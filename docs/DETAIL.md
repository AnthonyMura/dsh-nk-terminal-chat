# Terminal chat

Styles the chat conversation view of the Web GUI. Chat-only scope: fonts and
sizes are managed by the typography setup (dsh-font-probe + official
Appearance settings), not by this plugin.

- Every visible LLM reply is rendered as a bubble with the native bubble background and corner radius.
- When a turn contains thinking or process content, the final answer is separated from it by a `[reply]` label in pink-to-orange gradient text, with no empty line above it.
- That final-answer bubble carries an animated pink-to-orange gradient ring (motion stops under `prefers-reduced-motion`).
- Assistant replies and user prompts carry a terminal semantic palette (orange bold, green inline-code chips, amber emphasis, cyan links, pink headings and list markers, amber quote bars) on a softened base colour.

The plugin observes the chat DOM through stable `data-chat-*` attributes and only adds CSS classes of its own; it does not replace any shipped component.
