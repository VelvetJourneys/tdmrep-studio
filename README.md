# TDMRep AI Opt-Out Studio v1.0

**100% browser-local** toolkit for indie publishers, authors and legal teams to record
**TDM (text & data mining) and AI-training opt-out** in PDFs, EPUBs and websites —
compliant with the **W3C TDM Reservation Protocol** and the **EU AI Act Art. 53(1)(c)**.

Nothing is ever uploaded. There is no backend, no account, no tracking, no external CDN.
All parsing, XMP/ZIP injection and license validation runs in your browser via `crypto.subtle`
and `CompressionStream`.

---

## What it does

| Tab | Capability |
| --- | --- |
| **PDF XMP Guard & Injector** | 7-point TDMRep audit + real XMP packet injection via a clean ISO 32000-1 incremental update. Preserves pages/fonts, injects `tdm:reservation` / `tdm:policy`, and adds the PDF/A `pdfaExtension:schemas` declaration when PDF/A is detected. |
| **EPUB 3 TDMRep Injector** | Parses the OCF container, injects `<meta property="tdm:reservation">` / `<meta property="tdm:policy">` and `prefix="tdm: …"` into `content.opf`, then repackages a valid EPUB 3 with the uncompressed (STORE) `mimetype` entry as ZIP entry #0. |
| **Website Kit** | Generates `.well-known/tdmrep.json`, a human + machine-readable `tdm-policy.html`, and Nginx/Apache/Netlify header snippets. 100% free, no unlock required. |

## Hard guarantees

- **Zero network egress** — no fetch/XHR to any remote host; CSP blocks it anyway.
- **Strict CSP** — `default-src 'none'; script-src 'self'; style-src 'self'` (no `'unsafe-inline'`).
- **No `innerHTML` / `eval` / `new Function` / `document.write`** anywhere.
- **6-language i18n** — EN, DE, FR, ES, IT, PL (`?lang=en|de|fr|es|it|pl`; invalid → `en`).
- **Responsive** — 1440×900 and 375×812 with zero horizontal overflow.

## Run it

Serve the folder over any static HTTP server (CSP `'self'` needs a real origin):

```bash
# any static server works; e.g. Python:
python -m http.server 8080
# then open http://localhost:8080
```

> Opening `index.html` via `file://` also works, but `http://localhost` is recommended so
> CSP `'self'` and `crypto.subtle` resolve cleanly.

## Verification

```bash
npm run verify
```

`verify_tool.mjs` has **zero npm dependencies** — it uses Node's native `fetch`/`WebSocket`
to drive headless Chrome over CDP. It asserts, end-to-end:

- real PDF / PDF/A / encrypted-PDF / EPUB round-trips survive (pages preserved, valid output);
- XSS resistance and zero CSP violations / console errors / failed requests;
- all 6 locales render correctly at 375×812 with no horizontal overflow;
- Freemium flow (2 free fixes → 0) and Pro license unlock + batch ZIP.

It exits `0` only when **100% ALL PASS**.

---

## License model

- **Free**: 2 full injections/downloads.
- **Pro — $29 one-time**: unlimited injections + multi-file batch (2–500 PDFs/EPUBs → one ZIP
  with a CSV/JSON/MD audit report). Lifetime key, offline activation.

License keys look like `TDM-PRO-XXXX-XXXX-XXXX` and are validated deterministically (SHA-256
keyed checksum). Generate them with the **private** `generate_license_key.mjs` (gitignored):

```bash
node generate_license_key.mjs --serial 1A2B --email customer@example.com
```

> The secret embedded in `app.js` is a *sharing deterrent*, not DRM. For production-grade
> protection, pair the local license with a server-side activation/entitlement check.

## Files

```
index.html                 structure + CSP + i18n markup
styles.css                 design system (dark/light)
app.js                     all logic (PDF/EPUB/ZIP engines, license, UI)
verify_tool.mjs            headless-Chromium security + functional audit (npm run verify)
generate_license_key.mjs   PRIVATE — license-key generator (gitignored)
README.md / LICENSE        this file / MIT
```

## Legal

This tool records opt-out signals. It does **not** itself enforce them — enforcement is a
matter of downstream crawler/LLM-trainer compliance. Review the W3C TDM Reservation Protocol
and EU AI Act Art. 53(1)(c) before relying on the output for legal purposes.
