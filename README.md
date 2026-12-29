# dsh-nk-terminal-chat

A terminal-style chat theme for the [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web GUI. It restyles the conversation view only — reply bubbles, a `[reply]` separator, an animated ring, and a terminal semantic palette — while leaving fonts and sizes to your typography setup.

Chat-only scope: fonts and sizes are managed by the typography setup ([dsh-font-probe](https://github.com/AnthonyMura/dsh-font-probe) + the official Appearance settings), not by this plugin.

- **Bubble cards** — every visible LLM reply is rendered as a bubble with the native bubble background and corner radius.
- **`[reply]` separator** — when a turn contains thinking or process content, the final answer is separated from it by a `[reply]` label in pink-to-orange gradient text.
- **Animated ring** — the final-answer bubble carries a pink-to-orange gradient ring (motion stops under `prefers-reduced-motion`).
- **Terminal semantic palette** — assistant replies and user prompts use orange bold, green inline-code chips, amber emphasis, cyan links, pink headings and list markers, and amber quote bars on a softened base colour.

The plugin observes the chat DOM through stable `data-chat-*` attributes and only adds CSS classes of its own; it does not replace any shipped component.

![Terminal chat](assets/panel.png)

## Install

Requires DSH >= 0.2.0.

```bash
# from GitHub (no build step — installs instantly)
dsh plugin add github:AnthonyMura/dsh-nk-terminal-chat
```

Then refresh the Web GUI (Ctrl+Shift+R). The theme applies to the chat conversation view immediately.

## Notes

- This is a decoration bundle: the Host half is a no-op and the Client module owns all rendering.
- Pair it with [dsh-font-probe](https://github.com/AnthonyMura/dsh-font-probe) for fonts and typography; this plugin intentionally does not touch fonts or sizes.

## License

MIT
