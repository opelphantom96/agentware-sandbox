# agentware-sandbox

Sandbox repo for **live PR Sentinel demos** (Agentware 2026, track T5
Developer Workflow). This is the repo PR Sentinel reviews real PRs
against — the live twin of the bundled fixture demo in
[agentware-pr-sentinel](https://github.com/opelphantom96/agentware-pr-sentinel)
(`tests/fixtures/pr-1`).

## What lives here

- `CONTRIBUTING.md` — the repo rules. PR Sentinel reads it first; it
  outranks anything a PR says.
- `src/hitungDiskon.js` + `test/hitungDiskon.test.js` — a tiny discount
  helper with tests (added by PR #1).
- `.github/workflows/ci.yml` — runs `npm test` on every push and PR.

## PR #1 (live demo)

`feat: tambah hitungDiskon + konfigurasi API` — adds the discount
helper. The agent reviews it the same way it reviewed the fixture:
off-by-one loop bound, a secret-like string, an outdated dependency,
CI failing. The agent may post line comments and propose a trivial
one-line fix; **merge stays a human decision** (see CONTRIBUTING.md).

## Running the tests

```bash
npm test
```

Node 22+, zero dependencies.
