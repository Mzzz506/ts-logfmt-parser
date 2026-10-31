# logfmt line parser & formatter

I built this for my SaaS. You need to parse structured logs without pulling in a massive dependency tree. This parses and emits logfmt key-value pairs. It handles the quoting.

The one real gotcha with logfmt is escaped quotes inside values. Parsers usually choke when a value contains a literal quote character. This implementation tracks the escape state correctly. Your log pipeline will not drop lines.

It relies strictly on the TypeScript standard library. No external services. No extra packages to audit.

```
logfmt.ts
```

Look at the test file next to the implementation. It shows exactly how the parser handles edge cases.