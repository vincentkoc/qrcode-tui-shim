# qrcode-tui

thin compatibility shim for [`@vincentkoc/qrcode-tui`](https://www.npmjs.com/package/@vincentkoc/qrcode-tui).

the scoped package is the canonical package. this unscoped package exists so:

- `npm install qrcode-tui` works
- the `qrcode-tui` bin is easy to discover
- users have a clean migration path without landing on an empty placeholder

## install

```bash
npm install qrcode-tui
```

## usage

```ts
import { renderTerminal, renderSvg } from "qrcode-tui";

const terminalQr = await renderTerminal("https://openclaw.ai");
const svg = await renderSvg("https://openclaw.ai");
```

## cli

```bash
npx qrcode-tui "https://openclaw.ai"
npx qrcode-tui "https://openclaw.ai" --svg
echo "https://openclaw.ai" | npx qrcode-tui --utf8
```

## note

if you are wiring this into a repo you control, prefer depending on
`@vincentkoc/qrcode-tui` directly.
