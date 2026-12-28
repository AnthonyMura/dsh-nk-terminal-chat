/**
 * @local/llm-chat-bubbles — Web client decoration.
 *
 * Marks every visible LLM reply sheet with a bubble look, and on the final
 * answer of a turn that contains thinking/process content adds a "[reply]"
 * separator above it plus an animated pink-to-orange gradient ring.
 * All work is DOM marking plus injected CSS; no slot registration is needed.
 */
window.__ModuleLoader__.load({
  id: '@local/llm-chat-bubbles',
  factory() {
    const BUBBLE = 'data-llm-bubble';
    const FINAL = 'data-llm-final';
    const REPLY_KIND = '[data-chat-flow-kind="assistant-step"]';
    const PROCESS_MARKERS =
      '[data-step-process], [data-turn-process-member], [data-chat-flow-kind="tool-call"], [data-variant="think"]';

    const CSS_TEXT = `
/* @local/llm-chat-bubbles */

/* Bubble around every visible LLM reply sheet. */
[data-llm-bubble] {
  background: var(--dsw-specific-bubble, var(--dsw-alias-bg-layer-1));
  border-radius: var(--dsw-radius-xl, 14px);
  padding: 10px 16px;
}

/* "[reply]" separator before the final answer of a turn with process content. */
[data-llm-final]::before {
  content: "[reply]";
  display: block;
  margin: 0 0 10px;
  background: linear-gradient(90deg, #ff5fa2, #ff8b45);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

/* Animated pink-to-orange gradient ring on the final answer. */
@property --llm-bubble-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

[data-llm-final] {
  position: relative;
}

[data-llm-final]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 2px;
  background: conic-gradient(from var(--llm-bubble-angle),
    #ff5fa2, #ff8b45, #ffc24b, #ff8b45, #ff5fa2);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  pointer-events: none;
  animation: llm-bubble-spin 6s linear infinite;
}

@keyframes llm-bubble-spin {
  to { --llm-bubble-angle: 360deg; }
}

@media (prefers-reduced-motion: reduce) {
  [data-llm-final]::after { animation: none; }
}

/* Readability: render LLM reply text in a terminal-style monospace typeface.
   The shipped markdown container sets its own font-family, so it needs the rule directly. */
[data-chat-flow-kind="assistant-step"] {
  font-family: 'JetBrains Mono', 'JetBrainsMono NL', 'Cascadia Mono', 'Cascadia Code',
    Consolas, monospace;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] {
  font-family: 'JetBrains Mono', 'JetBrainsMono NL', 'Cascadia Mono', 'Cascadia Code',
    Consolas, monospace;
}
`;

    /** Whether the turn shows any thinking/process content beside plain replies. */
    function turnHasProcess(turn) {
      const rows = document.querySelectorAll('[data-chat-turn="' + CSS.escape(turn) + '"]');
      for (const row of rows) {
        if (row.matches(PROCESS_MARKERS) || row.querySelector(PROCESS_MARKERS)) return true;
      }
      return false;
    }

    function scan() {
      const seats = document.querySelectorAll(REPLY_KIND);
      const byTurn = new Map();
      for (const seat of seats) {
        /* Process-internal reply copies and hidden members are not visible replies. */
        if (seat.closest('[data-step-process-body]')) continue;
        if (seat.hasAttribute('data-turn-process-member')) continue;
        if (seat.hasAttribute('data-turn-process-hidden')) continue;
        const turn = seat.getAttribute('data-chat-turn');
        if (turn === null) continue;
        let list = byTurn.get(turn);
        if (!list) byTurn.set(turn, list = []);
        list.push(seat);
      }
      for (const [turn, list] of byTurn) {
        const finalSeat = turnHasProcess(turn) ? list[list.length - 1] : null;
        for (const seat of list) {
          if (!seat.hasAttribute(BUBBLE)) seat.setAttribute(BUBBLE, '');
          if (seat === finalSeat) {
            if (!seat.hasAttribute(FINAL)) seat.setAttribute(FINAL, '');
          } else if (seat.hasAttribute(FINAL)) {
            seat.removeAttribute(FINAL);
          }
        }
      }
    }

    return {
      apply(ctx) {
        try {
        const style = document.createElement('style');
        style.setAttribute('data-plugin', '@local/llm-chat-bubbles');
        style.textContent = CSS_TEXT;
        document.head.appendChild(style);

        let queued = false;
        const observer = new MutationObserver(() => {
          if (queued) return;
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            scan();
          });
        });

        const start = () => {
          observer.observe(document.body, { childList: true, subtree: true });
          scan();
        };
        if (document.body) start();
        else document.addEventListener('DOMContentLoaded', start, { once: true });

        const dispose = () => {
          observer.disconnect();
          style.remove();
        };
        /* Page unload drops the style and observer anyway; ctx.effect adds hot-reload cleanup.
           ctx.effect runs the callback at once and collects its return value as the disposer. */
        if (typeof ctx.effect === 'function') ctx.effect(() => dispose, 'llm-chat-bubbles: dom teardown');
        } catch {
          /* Decoration failures must not break the page. */
        }
      },
    };
  },
});
