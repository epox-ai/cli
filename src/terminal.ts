/**
 * Text the CLI prints can come from the server (error messages, a run's price summary, job errors).
 * Drop terminal control characters (C0 and C1 controls, so every ESC sequence) so an answer cannot
 * rewrite the screen, hide lines or retitle the terminal. Newlines and tabs stay.
 */
// eslint-disable-next-line no-control-regex -- control characters are exactly what is being removed
const TERMINAL_CONTROLS = /[\x00-\x08\x0b-\x1f\x7f-\x9f]/g;

export function printable(text: string): string {
  return text.replace(TERMINAL_CONTROLS, '');
}
