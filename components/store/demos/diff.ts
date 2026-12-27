export type Part = { text: string; changed: boolean };
export type Line = { kind: "same" | "add" | "del"; parts: Part[] };

/** Longest common subsequence. Returns pairs of matching positions. */
function matches<T>(a: T[], b: T[]): [number, number][] {
  const table = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
  const found: [number, number][] = [];
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) found.push([i++, j++]);
    else if (table[i + 1][j] >= table[i][j + 1]) i++;
    else j++;
  }
  return found;
}

function words(before: string, after: string): [Part[], Part[]] {
  const a = before.match(/\s+|[\p{L}\p{N}_]+|./gu) ?? [], b = after.match(/\s+|[\p{L}\p{N}_]+|./gu) ?? [];
  const pairs = matches(a, b);
  const mark = (list: string[], kept: Set<number>) => list.map((text, i) => ({ text, changed: !kept.has(i) }));
  return [mark(a, new Set(pairs.map((p) => p[0]))), mark(b, new Set(pairs.map((p) => p[1])))];
}

export function diffLines(before: string, after: string): Line[] {
  const a = before.split("\n"), b = after.split("\n");
  const out: Line[] = [];
  let i = 0, j = 0;
  for (const [x, y] of [...matches(a, b), [a.length, b.length]]) {
    const removed = a.slice(i, x), added = b.slice(j, y);
    // Lines that changed in place are paired, so only the words that differ are marked.
    const paired = removed.map((line, k) => (k < added.length ? words(line, added[k]) : null));
    removed.forEach((text, k) => out.push({ kind: "del", parts: paired[k]?.[0] ?? [{ text, changed: false }] }));
    added.forEach((text, k) => out.push({ kind: "add", parts: paired[k]?.[1] ?? [{ text, changed: false }] }));
    if (x < a.length && y < b.length) out.push({ kind: "same", parts: [{ text: a[x], changed: false }] });
    i = x + 1;
    j = y + 1;
  }
  return out;
}
