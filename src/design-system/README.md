# Design system — foundation

Use [tokens](tokens.ts) for colors, spacing and radii. Components grow only with actual screens.

- Button: 64 logical-unit minimum target, wrapping label, explicit role/state, icon hidden from assistive reading.
- AudioButton: repeat/stop with visible error; no autoplay when a screen reader is active.
- ScreenContainer: safe area, scroll and maximum content width; supports large text without fixed-height labels.
- FeedbackPanel: visual message and polite accessibility live region; no color-only feedback.
- StatusScreen: loading/retry without destructive data resets.

Typography uses device system fonts. No external font assets are distributed. Letterform suitability for teaching remains pending.
Navigation animations are disabled; no motion is required. Haptics are not introduced in this phase.
Contrast is checked against WCAG formulas in automated tests for the combinations actually used. This does not certify complete accessibility.
