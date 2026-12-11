/*
 * A stand-in for https://www.youtube.com/iframe_api, served by the player
 * test instead of the real script. It implements only the parts of YT.Player
 * our adapter calls, with a clock that runs while "playing".
 *
 * Why fake it: the test checks OUR wiring (controls → adapter → player, and
 * time → current chapter), not YouTube. The real embed needs the network,
 * can show consent screens or ads, and changes without notice, which would
 * make the test flaky for reasons we can't fix. Every call is recorded on
 * window.__fakeYouTube so the test can assert what the player was told.
 * The real embed is still checked by hand before launch.
 */
(() => {
  const DURATION_SECONDS = 600;
  const STATE = { unstarted: -1, ended: 0, playing: 1, paused: 2 };
  const calls = [];
  window.__fakeYouTube = { calls };

  class Player {
    constructor(target, options) {
      this.options = options;
      this.events = options.events ?? {};
      this.time = options.playerVars?.start ?? 0;
      this.playingSince = 0;
      this.state = STATE.unstarted;
      this.muted = false;
      this.iframe = document.createElement("iframe");
      this.iframe.dataset.fakeYoutube = options.videoId;
      target.replaceWith(this.iframe);
      setTimeout(() => this.events.onReady?.({ target: this }), 0);
    }

    record(name, ...args) {
      calls.push({ name, args });
    }

    setState(state) {
      this.state = state;
      this.events.onStateChange?.({ data: state, target: this });
    }

    getIframe() {
      return this.iframe;
    }

    getDuration() {
      return DURATION_SECONDS;
    }

    getCurrentTime() {
      if (this.state !== STATE.playing) return this.time;
      const elapsed = (performance.now() - this.playingSince) / 1000;
      return Math.min(DURATION_SECONDS, this.time + elapsed);
    }

    isMuted() {
      return this.muted;
    }

    playVideo() {
      this.record("playVideo");
      this.playingSince = performance.now();
      this.setState(STATE.playing);
    }

    pauseVideo() {
      this.record("pauseVideo");
      this.time = this.getCurrentTime();
      this.setState(STATE.paused);
    }

    seekTo(seconds) {
      this.record("seekTo", seconds);
      this.time = seconds;
      this.playingSince = performance.now();
    }

    mute() {
      this.muted = true;
    }

    unMute() {
      this.muted = false;
    }

    destroy() {
      this.record("destroy");
      this.iframe.remove();
    }
  }

  window.YT = { Player, PlayerState: STATE };
  window.onYouTubeIframeAPIReady?.();
})();
