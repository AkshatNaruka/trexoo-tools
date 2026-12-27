/** A small JSON reader that keeps numbers as written, so 9.00 and long ids stay exact, as in the app. */
export type Node =
  | { kind: "object"; items: [string, Node][] }
  | { kind: "array"; items: Node[] }
  | { kind: "string" | "number" | "word"; text: string };

export class JsonProblem extends Error {
  constructor(message: string, readonly line: number, readonly column: number) {
    super(message);
  }
}

export function parseJson(source: string): Node {
  let at = 0;
  const fail = (message: string, where = at): never => {
    const before = source.slice(0, where).split("\n");
    throw new JsonProblem(message, before.length, before[before.length - 1].length + 1);
  };
  const space = () => { while (/[ \t\r\n]/.test(source[at] ?? "")) at++; };

  function string(): string {
    const match = /^"(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*"/.exec(source.slice(at));
    if (!match) return fail("This text has no closing quote, or a character that needs a backslash.");
    at += match[0].length;
    return JSON.parse(match[0]);
  }

  function value(depth: number): Node {
    space();
    const c = source[at];
    if (depth > 200) return fail("This goes too many levels deep for the demo.");
    if (c === undefined) return fail("The text ends too early. A value is missing here.");
    if (c === '"') return { kind: "string", text: string() };
    if (c === "{" || c === "[") {
      const close = c === "{" ? "}" : "]";
      const start = at++;
      const pairs: [string, Node][] = [];
      const items: Node[] = [];
      space();
      while (source[at] !== close) {
        if (c === "{") {
          if (source[at] !== '"') fail(source[at] === undefined ? `This ${c} is never closed.` : "A name in double quotes should be here.", source[at] === undefined ? start : at);
          const name = string();
          space();
          if (source[at] !== ":") fail(`A colon is missing after "${name}".`);
          at++;
          pairs.push([name, value(depth + 1)]);
        } else {
          items.push(value(depth + 1));
        }
        space();
        if (source[at] === ",") {
          const comma = at++;
          space();
          if (source[at] === close) fail("There is a comma after the last item. Remove it.", comma);
        } else if (source[at] !== close) {
          fail(source[at] === undefined ? `This ${c} is never closed.` : "A comma is missing before this.", source[at] === undefined ? start : at);
        }
      }
      at++;
      return c === "{" ? { kind: "object", items: pairs } : { kind: "array", items };
    }
    const rest = source.slice(at);
    const number = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?(?![\w.])/.exec(rest);
    const word = /^(?:true|false|null)\b/.exec(rest);
    const found = number ?? word;
    if (!found) return fail("This is not a value JSON knows. Text needs double quotes.");
    at += found[0].length;
    return { kind: number ? "number" : "word", text: found[0] };
  }

  const root = value(0);
  space();
  if (at < source.length) fail("There is something extra after the end.");
  return root;
}

export function formatJson(node: Node, indent = ""): string {
  const inner = indent + "  ";
  if (node.kind === "object") return node.items.length ? `{\n${node.items.map(([k, v]) => `${inner}${JSON.stringify(k)}: ${formatJson(v, inner)}`).join(",\n")}\n${indent}}` : "{}";
  if (node.kind === "array") return node.items.length ? `[\n${node.items.map((v) => inner + formatJson(v, inner)).join(",\n")}\n${indent}]` : "[]";
  return node.kind === "string" ? JSON.stringify(node.text) : node.text;
}
