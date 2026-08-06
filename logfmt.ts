/** Minimal logfmt (key=value) parse/format. Zero dependencies. */
export function parse(line: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /(\w+)=("(?:[^"\\]|\\.)*"|\S+)/g;
  for (const m of line.matchAll(re)) {
    let v = m[2];
    if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1).replace(/\\(.)/g, '$1');
    out[m[1]] = v;
  }
  return out;
}
export function format(rec: Record<string, unknown>): string {
  return Object.entries(rec).map(([k, raw]) => {
    let v = String(raw);
    if (v === "" || /\s|[\\"]/.test(v)) v = '"' + v.replace(/[\\"]/g, '\\$&') + '"';
    return k + "=" + v;
  }).join(" ");
}
