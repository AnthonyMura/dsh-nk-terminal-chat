# LLM chat bubbles

Decorates the chat conversation view of the Web GUI:

- Every visible LLM reply is rendered as a bubble with the native bubble background and corner radius.
- When a turn contains thinking or process content, the final answer is separated from it by a `[reply]` label in pink-to-orange gradient text, with no empty line above it.
- That final-answer bubble carries an animated pink-to-orange gradient ring (motion stops under `prefers-reduced-motion`).
- Reply text renders in a terminal-style monospace stack (JetBrains Mono, Cascadia Mono, Consolas) for readability of dense LLM prose.

The plugin observes the chat DOM through stable `data-chat-*` attributes and only adds CSS classes of its own; it does not replace any shipped component.
