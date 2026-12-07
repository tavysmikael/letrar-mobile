import { tokens } from '../src/design-system/tokens';

function luminance(hex: string) {
  const channels = hex
    .slice(1)
    .match(/.{2}/g)!
    .map((part) => parseInt(part, 16) / 255)
    .map((value) =>
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
    );
  return channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722;
}
test.each([
  ['text', 'background'],
  ['text', 'surface'],
  ['muted', 'background'],
  ['surface', 'primary'],
  ['noticeText', 'notice'],
] as const)(
  'text contrast %s on %s meets the AA reference',
  (foreground, background) => {
    const values = [
      luminance(tokens.colors[foreground]),
      luminance(tokens.colors[background]),
    ];
    const ratio = (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  },
);
