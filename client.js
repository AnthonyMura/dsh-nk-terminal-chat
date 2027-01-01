/**
 * dsh-nk-terminal-chat — Web client decoration.
 *
 * Chat-view styling only: bubble cards, "[reply]" separator, animated ring
 * and the terminal semantic palette. Fonts and sizes are managed by the
 * typography setup, not here. All work is DOM marking plus injected CSS.
 */
window.__ModuleLoader__.load({
  id: 'dsh-nk-terminal-chat',
  factory() {
    const BUBBLE = 'data-llm-bubble';
    const FINAL = 'data-llm-final';
    const REPLY_KIND = '[data-chat-flow-kind="assistant-step"]';
    const PROCESS_MARKERS =
      '[data-step-process], [data-turn-process-member], [data-chat-flow-kind="tool-call"], [data-variant="think"]';

    const CSS_TEXT = `
/* dsh-nk-terminal-chat */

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

/* Base prose colour for assistant replies; semantic colours follow below. */
[data-chat-flow-kind="assistant-step"] [class*="markdown"] {
  color: #c9d1d9;
}

/* User prompt bubbles share the same base colour. */
[data-chat-flow-kind="user"] [class*="bubble"],
[data-chat-flow-kind="user"] [class*="bubble"] * {
  color: #c9d1d9;
}

/* Terminal palette: keywords and constructs get distinct colours so dense
   prose reads as syntax, not one solid grey block. */
[data-chat-flow-kind="assistant-step"] [class*="markdown"] :is(strong, b) {
  color: #ff8b45;
  font-weight: 700;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] em {
  color: #ffc24b;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] a {
  color: #79c0ff;
  text-decoration-color: rgba(121, 192, 255, 0.55);
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] :not(pre) > code {
  color: #7ee787;
  background: rgba(126, 231, 135, 0.09);
  border: 1px solid rgba(126, 231, 135, 0.28);
  border-radius: 4px;
  padding: 0 4px;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] pre code {
  color: #d4d4d4;
  background: transparent;
  border: 0;
  padding: 0;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] :is(h1, h2, h3, h4, h5, h6) {
  color: #ff5fa2;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] li::marker {
  color: #ff5fa2;
}

[data-chat-flow-kind="assistant-step"] [class*="markdown"] blockquote {
  border-left-color: #ffc24b;
  color: #9da7b3;
}

/* Light theme: the dark-terminal palette above is unreadable on light
   surfaces, so mirror it with darker hues; base text follows the theme
   tokens. The body carries data-ds-dark-theme only when dark is active. */
body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] {
  color: var(--dsw-alias-label-primary, #24292f);
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="user"] [class*="bubble"],
body:not([data-ds-dark-theme]) [data-chat-flow-kind="user"] [class*="bubble"] * {
  color: var(--dsw-alias-label-primary, #24292f);
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] :is(strong, b) {
  color: #bc4c00;
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] em {
  color: #9a6700;
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] a {
  color: #0969da;
  text-decoration-color: rgba(9, 105, 218, 0.55);
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] :not(pre) > code {
  color: #1a7f37;
  background: rgba(26, 127, 55, 0.08);
  border: 1px solid rgba(26, 127, 55, 0.3);
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] pre code {
  color: #24292f;
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] :is(h1, h2, h3, h4, h5, h6) {
  color: #c2185b;
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] li::marker {
  color: #c2185b;
}

body:not([data-ds-dark-theme]) [data-chat-flow-kind="assistant-step"] [class*="markdown"] blockquote {
  border-left-color: #9a6700;
  color: var(--dsw-alias-label-secondary, #59636e);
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
        style.setAttribute('data-plugin', 'dsh-nk-terminal-chat');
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
        if (typeof ctx.effect === 'function') ctx.effect(() => dispose, 'terminal-chat: dom teardown');
        } catch {
          /* Decoration failures must not break the page. */
        }
      },
    };
  },
});
