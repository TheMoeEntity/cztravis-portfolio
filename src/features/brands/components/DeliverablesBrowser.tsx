"use client";

import { useState, useTransition } from "react";

import { SHOW_EARLIER_LABEL } from "@/constants/copy";
import { loadEarlierDeliverables } from "@/features/brands/actions/deliverableActions";
import { MonthGrid } from "@/features/brands/components/MonthGrid";
import type { DeliverablesBrowserProps } from "@/features/brands/types";
import { deliverableMonths, placeholderMonths } from "@/features/brands/utils/brandUtils";

/**
 * The month groups plus "Show earlier work". The first page arrives with the
 * HTML (server-rendered, so it's indexable and shows without JavaScript);
 * each click appends the next page. Pages are merged before grouping, so a
 * month split across two pages becomes one group.
 */
export function DeliverablesBrowser({ brandId, type, initialPage }: DeliverablesBrowserProps) {
  const [items, setItems] = useState(initialPage.items);
  const [cursor, setCursor] = useState(initialPage.nextCursor);
  const [failed, setFailed] = useState(false);
  const [isPending, startTransition] = useTransition();

  function showEarlier() {
    if (!cursor) return;
    setFailed(false);
    startTransition(async () => {
      try {
        const page = await loadEarlierDeliverables({ brandId, type, cursor });
        setItems((current) => [...current, ...page.items]);
        setCursor(page.nextCursor);
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className="flex flex-col gap-16">
      <MonthGrid months={items.length > 0 ? deliverableMonths(items) : placeholderMonths()} />
      {cursor && (
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={showEarlier}
            disabled={isPending}
            aria-busy={isPending}
            className="self-start text-ui underline-offset-4 hover:underline disabled:text-ink-muted"
          >
            {SHOW_EARLIER_LABEL}
          </button>
          {failed && (
            <p role="alert" className="text-body-sm text-ink-muted">
              Couldn&rsquo;t load earlier work. Try again.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
