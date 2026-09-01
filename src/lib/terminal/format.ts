import type { TermLine, TermSpan, TermColor } from "./types";

const COLOR_MAP: Record<string, TermColor> = {
  accent: "accent",
  green: "green",
  cyan: "cyan",
  red: "red",
  yellow: "yellow",
  dim: "dim",
  purple: "purple",
  bold: "default",
};

/**
 * Parse a line of markup into styled spans.
 * Markup: {{accent}}text{{/accent}} or {{bold}}text{{/bold}}.
 * Plain text is also accepted, and `{{dim}}` is restored automatically.
 */
export function parseLine(input: string): TermLine {
  const spans: TermSpan[] = [];
  const re = /\{\{([a-z]+)\}\}(.*?)\{\{\/\1\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const pushPlain = (text: string) => {
    if (!text) return;
    const last = spans[spans.length - 1];
    if (last && !last.color && !last.bold) {
      last.text += text;
    } else {
      spans.push({ text });
    }
  };

  while ((match = re.exec(input)) !== null) {
    pushPlain(input.slice(lastIndex, match.index));
    const [full, tag, inner] = match;
    const color = COLOR_MAP[tag];
    if (color === "default") {
      spans.push({ text: inner, bold: true });
    } else if (color) {
      spans.push({ text: inner, color });
    } else {
      pushPlain(full);
    }
    lastIndex = match.index + full.length;
  }
  pushPlain(input.slice(lastIndex));
  return spans;
}

export function line(input: string): TermLine {
  if (typeof input === "string") return parseLine(input);
  return input;
}

export function lines(inputs: string[]): TermLine[] {
  return inputs.map(line);
}

export function emptyLine(): TermLine {
  return [{ text: "" }];
}

export function spacedLine(count = 1): TermLine[] {
  return Array.from({ length: count }, () => emptyLine());
}

export function joinSpans(...parts: TermSpan[]): TermSpan[] {
  return parts;
}

export function firstText(ln: TermLine): string {
  return ln.map((s) => s.text).join("");
}
