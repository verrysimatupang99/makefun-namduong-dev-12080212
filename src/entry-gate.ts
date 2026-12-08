const utf8 = new TextEncoder();

export function assertValidEntryLine(text: string): void {
  const bytes = utf8.encode(text).length;
  const terminal = /[.!?]$/u.test(text);
  const terminalMarks = text.match(/[.!?](?!\d)/gu) ?? [];

  if (bytes < 1 || bytes > 280) {
    throw new Error(`entry must be 1..280 UTF-8 bytes, got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (!terminal || terminalMarks.length !== 1) {
    throw new Error("entry must read as one sentence");
  }
}
