import path from "node:path";

import { expect, test, type Page } from "@playwright/test";

import { ROUTES } from "@/constants/routes";
import { PLAYER_LABELS, YOUTUBE_API_SRC } from "@/constants/video";
import { formatTimestamp, parseTimestamp } from "@/lib/utils/timeUtils";

import { settle } from "./support/page";
import { linksUnder } from "./support/routes";
import type { FakeYouTubeCall, FakeYouTubeWindow } from "./support/types";

/*
 * Play → seek → chapter on an episode page, against a fake YouTube API (see
 * fixtures/fake-youtube-api.js for why). The real embed is checked by hand.
 */
const FAKE_YOUTUBE = path.join(__dirname, "fixtures", "fake-youtube-api.js");

async function youTubeCalls(page: Page): Promise<FakeYouTubeCall[]> {
  return page.evaluate(() => (window as FakeYouTubeWindow).__fakeYouTube?.calls ?? []);
}

async function lastSeek(page: Page): Promise<unknown> {
  const seeks = (await youTubeCalls(page)).filter(({ name }) => name === "seekTo");
  return seeks.at(-1)?.args[0];
}

/** The first note that has chapters (an episode), or null if none does. */
async function findEpisode(page: Page): Promise<string | null> {
  for (const href of await linksUnder(page, ROUTES.notes, `${ROUTES.notes}/`)) {
    await page.goto(href);
    await settle(page);
    if (await page.getByRole("heading", { name: PLAYER_LABELS.chapters }).count()) return href;
  }
  return null;
}

test("play an episode, seek, then jump to a chapter", async ({ page }) => {
  await page.route(YOUTUBE_API_SRC, (route) =>
    route.fulfill({ path: FAKE_YOUTUBE, contentType: "text/javascript" }),
  );

  const episode = await findEpisode(page);
  test.skip(!episode, "No note with chapters to test against.");

  const player = page.getByRole("region", { name: /^Video: / });
  await player.getByRole("button", { name: new RegExp(`^${PLAYER_LABELS.play}: `) }).click();

  // Playing: the control flips to Pause and the clock moves.
  await expect(player.getByRole("button", { name: PLAYER_LABELS.pause })).toBeVisible();
  await expect
    .poll(async () => (await youTubeCalls(page)).map(({ name }) => name))
    .toContain("playVideo");

  // Seek to 2:00 with the slider.
  const seek = player.getByRole("slider", { name: PLAYER_LABELS.seek });
  await seek.fill("120");
  await expect.poll(() => lastSeek(page)).toBe(120);
  await expect(seek).toHaveAttribute("aria-valuetext", new RegExp(`^${formatTimestamp(120)} of`));

  // Jump to the second chapter: the player seeks to its start and the
  // chapter is marked current.
  const chapters = page
    .getByRole("heading", { name: PLAYER_LABELS.chapters })
    .locator("xpath=..")
    .getByRole("button");
  const chapter = chapters.nth(1);
  const label = (await chapter.locator("span").first().textContent())
    ?.replace("Jump to", "")
    .trim();
  const start = parseTimestamp(label ?? "");
  expect(start, `chapter label "${label}" is a timestamp`).not.toBeNull();

  await chapter.click();
  await expect.poll(() => lastSeek(page)).toBe(start);
  await expect(chapter).toHaveAttribute("aria-current", "true");
  await expect(chapters.first()).not.toHaveAttribute("aria-current", "true");

  // Pause keeps the position.
  await player.getByRole("button", { name: PLAYER_LABELS.pause }).click();
  await expect(player.getByRole("button", { name: PLAYER_LABELS.play, exact: true })).toBeVisible();
});
