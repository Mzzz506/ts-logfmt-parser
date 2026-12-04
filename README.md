# logfmt line parser & formatter

Parse and emit logfmt (key=value) log lines — zero dependencies, handles quoting.

TypeScript Logfmt Parser uses only the typescript standard library; there is no service or dependency to install.

```
logfmt.ts
```
Run the TypeScript Logfmt Parser test next to the implementation for concrete examples.

## Common questions

**Why is there no client library in the dependencies?**  
One is not needed: the call is a single HTTPS call inside `logfmt.test.ts`, and `npx tsx` is the only tooling involved. For a logfmt example that is the entire dependency story.
