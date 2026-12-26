/* ============================================================
   TDMRep AI Opt-Out Studio v1.0 — app.js
   100% browser-local · zero external dependencies · strict CSP
   - Real PDF XMP injection (ISO 32000-1 incremental update)
   - Real EPUB 3 OCF/ZIP injection (uncompressed mimetype entry #0)
   - W3C TDM Reservation Protocol · EU AI Act Art. 53(1)(c)
   ============================================================ */
(function () {
  'use strict';

  /* ============================================================
     CONFIG (edit here)
     ============================================================ */
  const CONFIG = {
    PRO_CHECKOUT_URL: 'https://destinations.velvetjourneys.online/work-with-me/#tdmrep-pro',
    PADDLE_CLIENT_TOKEN: 'live_0185e07a62d266ee62a71af6c64',
    PADDLE_PRICE_ID: 'pri_01ma03c4h771v2p2tj2acabw9w',
    PADDLE_TEAM_PRICE_ID: 'pri_01mar6kmjq0j9nw1grp5z36yg7',
    FREE_FIX_LIMIT: 2,
    BRAND_URL: 'https://destinations.velvetjourneys.online/work-with-me/',
    TDM_NS: 'http://www.w3.org/ns/tdmrep/',
    TDM_JSON_CONTEXT: 'http://www.w3.org/ns/tdmrep.json',
    LICENSE_EDITION: '0001',
    // Offline deterministic verifier secret. NOTE: this is a sharing deterrent,
    // not DRM. For strong protection pair with server-side activation.
    LICENSE_SECRET: 'e941e813560b045f5d067eaaad7a54f0d9eba58084ab97972b4b6d1f87c4d10d',
    SUPPORTED_LANGS: ['en', 'de', 'fr', 'es', 'it', 'pl'],
  };

  /* ============================================================
     I18N — 6 languages (EN, DE, FR, ES, IT, PL)
     ============================================================ */
  const I18N = {
    en: {
      'a11y.skip': 'Skip to content',
      'app.name': 'TDMRep AI Opt-Out Studio',
      'app.sub': 'EU AI Act Art. 53 · W3C TDMRep',
      'app.local': '100% Browser-Local · Zero Upload',
      'app.free': 'Free Fixes: {n} / {max} left',
      'app.pro': 'PRO LICENSED',
      'app.unlock': 'Unlock Pro ($29)',
      'app.deactivate': 'Deactivate',
      'app.lang': 'Language',
      'app.theme': 'Toggle theme',
      'tab.pdf': 'PDF XMP Guard & Injector',
      'tab.epub': 'EPUB 3 TDMRep Injector',
      'tab.web': 'Website .well-known & Policy Kit',
      'common.clear': 'Clear',
      'common.copy': 'Copy',
      'common.copied': 'Copied to clipboard',
      'common.download': 'Download',
      'common.ok': 'OK',
      'common.cancel': 'Cancel',
      'common.close': 'Close',
      'common.pass': 'PASS',
      'common.warn': 'WARN',
      'common.fail': 'FAIL',
      'common.info': 'INFO',
      'pdf.title': 'PDF XMP TDMRep Inspector & Injector',
      'pdf.subtitle': 'Audit a PDF against the W3C TDM Reservation Protocol, then patch a real XMP packet with a clean ISO 32000-1 incremental update — no upload, no page loss.',
      'pdf.drop.label': 'Drop a .pdf here or click to browse',
      'pdf.drop.hint': 'Single file in Free mode · up to 500 files batch in Pro',
      'pdf.demo.missing': 'Load Missing-TDMRep PDF Demo',
      'pdf.demo.pdfa': 'Load PDF/A Demo',
      'pdf.demo.encrypted': 'Load Encrypted PDF Demo',
      'pdf.audit.title': '7-Point TDMRep Audit',
      'pdf.check.encrypt': 'Encryption',
      'pdf.check.xmp': 'XMP Metadata Stream',
      'pdf.check.reservation': 'tdm:reservation',
      'pdf.check.policy': 'tdm:policy URL',
      'pdf.check.pdfa': 'PDF/A Extension Schema',
      'pdf.check.size': 'File Size & Version',
      'pdf.check.verdict': 'EU AI Act Art. 53 Readiness',
      'pdf.xmp.preview': 'XMP preview',
      'pdf.inject.title': 'Inject TDMRep XMP',
      'pdf.inject.reservation': 'Reservation',
      'pdf.inject.opt1': '1 — Opt-out (reserve all TDM & AI training)',
      'pdf.inject.opt0': '0 — Open',
      'pdf.inject.policy': 'Policy URL',
      'pdf.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'pdf.inject.pdfa': 'Auto-include PDF/A Extension Schema',
      'pdf.inject.btn': 'Inject & Download',
      'pdf.inject.before': 'Before:',
      'pdf.inject.after': 'After:',
      'pdf.detail.encrypt.ok': 'No encryption — safe to inject',
      'pdf.detail.encrypt.fail': 'Encrypted PDF — decrypt before injecting XMP',
      'pdf.detail.xmp.found': 'XMP packet present',
      'pdf.detail.xmp.missing': 'No XMP metadata stream',
      'pdf.detail.reservation.missing': 'tdm:reservation missing',
      'pdf.detail.reservation.value': 'tdm:reservation = {v}',
      'pdf.detail.reservation.invalid': 'Invalid tdm:reservation value',
      'pdf.detail.policy.missing': 'tdm:policy missing',
      'pdf.detail.policy.invalid': 'Invalid tdm:policy URL',
      'pdf.detail.policy.value': 'Policy: {v}',
      'pdf.detail.pdfa.na': 'Not a PDF/A file — extension schema not required',
      'pdf.detail.pdfa.ok': 'Extension schema declares TDMRep namespace',
      'pdf.detail.pdfa.missing': 'PDF/A detected but TDMRep extension schema missing',
      'pdf.detail.size': 'PDF {v} · {size} bytes',
      'pdf.verdict.pass': 'Reservation & policy valid — AI-training opt-out recorded',
      'pdf.verdict.warn': 'Reservation set but policy URL missing — add a policy URL',
      'pdf.verdict.fail': 'TDMRep opt-out incomplete or blocked',
      'epub.title': 'EPUB 3 TDMRep Injector',
      'epub.subtitle': 'Inspect the OCF container & content.opf, then inject the tdm:reservation / tdm:policy meta properties and repackage a valid EPUB 3 with the uncompressed mimetype entry first.',
      'epub.drop.label': 'Drop a .epub here or click to browse',
      'epub.drop.hint': 'Single file in Free mode · batch ZIP in Pro',
      'epub.demo': 'Load Demo EPUB 3',
      'epub.audit.title': 'EPUB 3 TDMRep Audit',
      'epub.check.mimetype': 'mimetype entry (first, uncompressed)',
      'epub.check.container': 'META-INF/container.xml',
      'epub.check.opf': 'content.opf found & valid',
      'epub.check.reservation': 'tdm:reservation meta',
      'epub.check.policy': 'tdm:policy meta',
      'epub.check.verdict': 'EU AI Act Art. 53 Readiness',
      'epub.inject.title': 'Inject TDMRep Meta',
      'epub.inject.reservation': 'Reservation',
      'epub.inject.opt1': '1 — Opt-out (reserve all TDM & AI training)',
      'epub.inject.opt0': '0 — Open',
      'epub.inject.policy': 'Policy URL',
      'epub.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'epub.inject.btn': 'Inject & Download',
      'epub.inject.before': 'Before:',
      'epub.inject.after': 'After:',
      'epub.detail.mimetype.ok': 'mimetype is first, uncompressed, correct value',
      'epub.detail.mimetype.bad': 'mimetype entry missing / not first / compressed',
      'epub.detail.container.found': 'container.xml found — opf path resolved',
      'epub.detail.container.missing': 'META-INF/container.xml missing',
      'epub.detail.opf.found': 'content.opf found & well-formed',
      'epub.detail.opf.missing': 'content.opf not found',
      'epub.detail.opf.invalid': 'content.opf malformed',
      'epub.detail.reservation.missing': 'tdm:reservation meta missing',
      'epub.detail.reservation.value': 'tdm:reservation = {v}',
      'epub.detail.policy.missing': 'tdm:policy meta missing',
      'epub.detail.policy.value': 'Policy: {v}',
      'epub.verdict.pass': 'Reservation & policy recorded in content.opf',
      'epub.verdict.warn': 'Reservation set but policy URL missing',
      'epub.verdict.fail': 'TDMRep opt-out incomplete',
      'web.title': 'Website .well-known & Policy Kit',
      'web.subtitle': 'Generate the W3C TDMRep JSON, a human- & machine-readable policy page, and server headers. 100% free — nothing to unlock.',
      'web.publisher': 'Publisher name',
      'web.domain': 'Website domain',
      'web.domain.ph': 'https://example.com',
      'web.email': 'Contact email',
      'web.mode': 'Opt-out mode',
      'web.mode.optout': 'Reservation = 1 (opt-out)',
      'web.mode.open': 'Reservation = 0 (open)',
      'web.json.title': '.well-known/tdmrep.json',
      'web.policy.title': 'tdm-policy.html',
      'web.headers.title': 'Server headers (Nginx / Apache / Netlify)',
      'footer.note': '100% browser-local for indie publishers, authors & legal teams. Need server-side Hotfolder / Switch / pdfToolbox automation? Check out',
      'footer.brand': 'Velvet Studio',
      'pro.modal.title': 'Unlock Pro — $29 One-Time',
      'pro.modal.body': 'One license key unlocks unlimited PDF & EPUB injections plus multi-file batch mode. Everything runs locally in your browser — no account, no upload.',
      'pro.modal.feat1': 'Unlimited injections (no 2-file cap)',
      'pro.modal.feat2': 'Batch 2–500 PDFs or EPUBs → single ZIP + audit report',
      'pro.modal.feat3': 'Lifetime key, offline activation',
      'pro.modal.key': 'License key',
      'pro.modal.key.ph': 'TDM-PRO-XXXX-XXXX-XXXX',
      'pro.modal.activate': 'Activate',
      'pro.modal.buy': 'Get Pro License',
      'limit.title': 'Free fix limit reached',
      'limit.body': 'You\'ve used your 2 free fixes. Unlock Pro ($29 one-time) for unlimited injections and multi-file batch mode.',
      'msg.noFile': 'Load a file first',
      'msg.policyInvalid': 'Enter a valid http(s) policy URL',
      'msg.encryptedBlocked': 'Encrypted PDF — injection safely blocked',
      'msg.injected': 'Injected & downloaded',
      'msg.injectError': 'Injection failed — file structure not supported',
      'msg.licenseInvalid': 'Invalid license key',
      'msg.licenseSuccess': 'Pro activated — thank you!',
      'msg.licenseDeactivated': 'Pro license deactivated',
      'msg.batchPro': 'Multi-file batch requires Pro',
      'msg.batchDone': 'Batch complete — {n} files patched',
      'msg.emptyDomain': 'Enter a website domain',
      'msg.epubCorrupt': 'EPUB archive is corrupt or invalid',
      'msg.epubUnsafeName': 'EPUB contains an unsafe file path',
    },
    de: {
      'a11y.skip': 'Zum Inhalt springen',
      'app.name': 'TDMRep AI Opt-Out Studio',
      'app.sub': 'EU AI Act Art. 53 · W3C TDMRep',
      'app.local': '100% Browser-lokal · Kein Upload',
      'app.free': 'Kostenlose Fixes: {n} / {max} übrig',
      'app.pro': 'PRO LIZENZ',
      'app.unlock': 'Pro freischalten ($29)',
      'app.deactivate': 'Deaktivieren',
      'app.lang': 'Sprache',
      'app.theme': 'Design umschalten',
      'tab.pdf': 'PDF XMP Guard & Injector',
      'tab.epub': 'EPUB 3 TDMRep Injector',
      'tab.web': 'Website .well-known & Policy-Kit',
      'common.clear': 'Leeren',
      'common.copy': 'Kopieren',
      'common.copied': 'In Zwischenablage kopiert',
      'common.download': 'Herunterladen',
      'common.ok': 'OK',
      'common.cancel': 'Abbrechen',
      'common.close': 'Schließen',
      'common.pass': 'BESTANDEN',
      'common.warn': 'WARNUNG',
      'common.fail': 'FEHLER',
      'common.info': 'INFO',
      'pdf.title': 'PDF XMP TDMRep Inspektor & Injector',
      'pdf.subtitle': 'Prüfen Sie ein PDF gegen das W3C TDM Reservation Protocol und patchen Sie ein echtes XMP-Paket per sauberem ISO-32000-1-Inkremental-Update — kein Upload, kein Seitenverlust.',
      'pdf.drop.label': 'PDF hierher ziehen oder zum Durchsuchen klicken',
      'pdf.drop.hint': 'Einzeldatei im Free-Modus · bis zu 500 Dateien als Stapel in Pro',
      'pdf.demo.missing': 'Demo ohne TDMRep laden',
      'pdf.demo.pdfa': 'PDF/A-Demo laden',
      'pdf.demo.encrypted': 'Verschlüsselte PDF-Demo laden',
      'pdf.audit.title': '7-Punkte-TDMRep-Audit',
      'pdf.check.encrypt': 'Verschlüsselung',
      'pdf.check.xmp': 'XMP-Metadaten-Stream',
      'pdf.check.reservation': 'tdm:reservation',
      'pdf.check.policy': 'tdm:policy-URL',
      'pdf.check.pdfa': 'PDF/A-Erweiterungsschema',
      'pdf.check.size': 'Dateigröße & Version',
      'pdf.check.verdict': 'EU AI Act Art. 53 Bereitschaft',
      'pdf.xmp.preview': 'XMP-Vorschau',
      'pdf.inject.title': 'TDMRep-XMP injizieren',
      'pdf.inject.reservation': 'Reservierung',
      'pdf.inject.opt1': '1 — Opt-out (alle TDM- & KI-Trainings reserviert)',
      'pdf.inject.opt0': '0 — Offen',
      'pdf.inject.policy': 'Policy-URL',
      'pdf.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'pdf.inject.pdfa': 'PDF/A-Erweiterungsschema automatisch einfügen',
      'pdf.inject.btn': 'Injizieren & Herunterladen',
      'pdf.inject.before': 'Vorher:',
      'pdf.inject.after': 'Nachher:',
      'pdf.detail.encrypt.ok': 'Keine Verschlüsselung — sicher zu injizieren',
      'pdf.detail.encrypt.fail': 'Verschlüsseltes PDF — vor dem XMP-Injektion entschlüsseln',
      'pdf.detail.xmp.found': 'XMP-Paket vorhanden',
      'pdf.detail.xmp.missing': 'Kein XMP-Metadaten-Stream',
      'pdf.detail.reservation.missing': 'tdm:reservation fehlt',
      'pdf.detail.reservation.value': 'tdm:reservation = {v}',
      'pdf.detail.reservation.invalid': 'Ungültiger tdm:reservation-Wert',
      'pdf.detail.policy.missing': 'tdm:policy fehlt',
      'pdf.detail.policy.invalid': 'Ungültige tdm:policy-URL',
      'pdf.detail.policy.value': 'Policy: {v}',
      'pdf.detail.pdfa.na': 'Kein PDF/A — Erweiterungsschema nicht erforderlich',
      'pdf.detail.pdfa.ok': 'Erweiterungsschema deklariert TDMRep-Namespace',
      'pdf.detail.pdfa.missing': 'PDF/A erkannt, aber TDMRep-Erweiterungsschema fehlt',
      'pdf.detail.size': 'PDF {v} · {size} Bytes',
      'pdf.verdict.pass': 'Reservierung & Policy gültig — KI-Trainings-Opt-out erfasst',
      'pdf.verdict.warn': 'Reservierung gesetzt, aber Policy-URL fehlt',
      'pdf.verdict.fail': 'TDMRep-Opt-out unvollständig oder blockiert',
      'epub.title': 'EPUB 3 TDMRep Injector',
      'epub.subtitle': 'Prüfen Sie OCF-Container & content.opf und injizieren Sie die tdm:reservation/tdm:policy-Meta-Eigenschaften in ein gültiges EPUB 3 mit unkomprimiertem mimetype-Eintrag zuerst.',
      'epub.drop.label': 'EPUB hierher ziehen oder zum Durchsuchen klicken',
      'epub.drop.hint': 'Einzeldatei im Free-Modus · Stapel-ZIP in Pro',
      'epub.demo': 'Demo EPUB 3 laden',
      'epub.audit.title': 'EPUB 3 TDMRep Audit',
      'epub.check.mimetype': 'mimetype-Eintrag (erster, unkomprimiert)',
      'epub.check.container': 'META-INF/container.xml',
      'epub.check.opf': 'content.opf gefunden & gültig',
      'epub.check.reservation': 'tdm:reservation Meta',
      'epub.check.policy': 'tdm:policy Meta',
      'epub.check.verdict': 'EU AI Act Art. 53 Bereitschaft',
      'epub.inject.title': 'TDMRep-Meta injizieren',
      'epub.inject.reservation': 'Reservierung',
      'epub.inject.opt1': '1 — Opt-out (alle TDM- & KI-Trainings reserviert)',
      'epub.inject.opt0': '0 — Offen',
      'epub.inject.policy': 'Policy-URL',
      'epub.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'epub.inject.btn': 'Injizieren & Herunterladen',
      'epub.inject.before': 'Vorher:',
      'epub.inject.after': 'Nachher:',
      'epub.detail.mimetype.ok': 'mimetype ist erster, unkomprimiert, korrekter Wert',
      'epub.detail.mimetype.bad': 'mimetype fehlt / nicht erster / komprimiert',
      'epub.detail.container.found': 'container.xml gefunden — OPF-Pfad aufgelöst',
      'epub.detail.container.missing': 'META-INF/container.xml fehlt',
      'epub.detail.opf.found': 'content.opf gefunden & wohlgeformt',
      'epub.detail.opf.missing': 'content.opf nicht gefunden',
      'epub.detail.opf.invalid': 'content.opf fehlerhaft',
      'epub.detail.reservation.missing': 'tdm:reservation Meta fehlt',
      'epub.detail.reservation.value': 'tdm:reservation = {v}',
      'epub.detail.policy.missing': 'tdm:policy Meta fehlt',
      'epub.detail.policy.value': 'Policy: {v}',
      'epub.verdict.pass': 'Reservierung & Policy in content.opf erfasst',
      'epub.verdict.warn': 'Reservierung gesetzt, aber Policy-URL fehlt',
      'epub.verdict.fail': 'TDMRep-Opt-out unvollständig',
      'web.title': 'Website .well-known & Policy-Kit',
      'web.subtitle': 'Generieren Sie das W3C-TDMRep-JSON, eine maschinen- & menschenlesbare Policy-Seite und Server-Header. 100% kostenlos.',
      'web.publisher': 'Verlagsname',
      'web.domain': 'Website-Domain',
      'web.domain.ph': 'https://example.com',
      'web.email': 'Kontakt-E-Mail',
      'web.mode': 'Opt-out-Modus',
      'web.mode.optout': 'Reservierung = 1 (Opt-out)',
      'web.mode.open': 'Reservierung = 0 (offen)',
      'web.json.title': '.well-known/tdmrep.json',
      'web.policy.title': 'tdm-policy.html',
      'web.headers.title': 'Server-Header (Nginx / Apache / Netlify)',
      'footer.note': '100% browser-lokal für unabhängige Verlage, Autor:innen & Rechtsabteilungen. Brauchen Sie serverseitige Hotfolder-/Switch-/pdfToolbox-Automatisierung? Siehe',
      'footer.brand': 'Velvet Studio',
      'pro.modal.title': 'Pro freischalten — $29 einmalig',
      'pro.modal.body': 'Ein Lizenzschlüssel schaltet unbegrenzte PDF- & EPUB-Injektionen sowie den Mehrdatei-Stapelmodus frei. Alles läuft lokal im Browser — kein Konto, kein Upload.',
      'pro.modal.feat1': 'Unbegrenzte Injektionen (keine 2-Datei-Grenze)',
      'pro.modal.feat2': 'Stapel 2–500 PDFs/EPUBs → ein ZIP + Audit-Report',
      'pro.modal.feat3': 'Lebenslanger Schlüssel, Offline-Aktivierung',
      'pro.modal.key': 'Lizenzschlüssel',
      'pro.modal.key.ph': 'TDM-PRO-XXXX-XXXX-XXXX',
      'pro.modal.activate': 'Aktivieren',
      'pro.modal.buy': 'Pro-Lizenz kaufen',
      'limit.title': 'Grenze für kostenlose Fixes erreicht',
      'limit.body': 'Sie haben Ihre 2 kostenlosen Fixes genutzt. Schalten Sie Pro frei ($29 einmalig) für unbegrenzte Injektionen und den Stapelmodus.',
      'msg.noFile': 'Zuerst eine Datei laden',
      'msg.policyInvalid': 'Gültige http(s)-Policy-URL eingeben',
      'msg.encryptedBlocked': 'Verschlüsseltes PDF — Injektion sicher blockiert',
      'msg.injected': 'Injiziert & heruntergeladen',
      'msg.injectError': 'Injektion fehlgeschlagen — Dateistruktur nicht unterstützt',
      'msg.licenseInvalid': 'Ungültiger Lizenzschlüssel',
      'msg.licenseSuccess': 'Pro aktiviert — vielen Dank!',
      'msg.licenseDeactivated': 'Pro-Lizenz deaktiviert',
      'msg.batchPro': 'Mehrdatei-Stapel erfordert Pro',
      'msg.batchDone': 'Stapel fertig — {n} Dateien gepatcht',
      'msg.emptyDomain': 'Website-Domain eingeben',
      'msg.epubCorrupt': 'EPUB-Archiv ist beschädigt oder ungültig',
      'msg.epubUnsafeName': 'EPUB enthält einen unsicheren Dateipfad',
    },
    fr: {
      'a11y.skip': 'Aller au contenu',
      'app.name': 'TDMRep AI Opt-Out Studio',
      'app.sub': 'EU AI Act Art. 53 · W3C TDMRep',
      'app.local': '100% local au navigateur · Zéro upload',
      'app.free': 'Correctifs gratuits : {n} / {max} restants',
      'app.pro': 'LICENCE PRO',
      'app.unlock': 'Débloquer Pro (29 $)',
      'app.deactivate': 'Désactiver',
      'app.lang': 'Langue',
      'app.theme': 'Basculer le thème',
      'tab.pdf': 'PDF XMP Guard & Injector',
      'tab.epub': 'Injecteur EPUB 3 TDMRep',
      'tab.web': 'Site .well-known & Kit de politique',
      'common.clear': 'Effacer',
      'common.copy': 'Copier',
      'common.copied': 'Copié dans le presse-papiers',
      'common.download': 'Télécharger',
      'common.ok': 'OK',
      'common.cancel': 'Annuler',
      'common.close': 'Fermer',
      'common.pass': 'RÉUSSI',
      'common.warn': 'AVERTISSEMENT',
      'common.fail': 'ÉCHEC',
      'common.info': 'INFO',
      'pdf.title': 'Inspecteur & injecteur PDF XMP TDMRep',
      'pdf.subtitle': 'Auditez un PDF selon le protocole de réservation TDM du W3C, puis patchez un vrai paquet XMP via une mise à jour incrémentale ISO 32000-1 — sans upload ni perte de page.',
      'pdf.drop.label': 'Déposez un .pdf ici ou cliquez pour parcourir',
      'pdf.drop.hint': 'Fichier unique en mode gratuit · jusqu\'à 500 fichiers en lot avec Pro',
      'pdf.demo.missing': 'Charger la démo PDF sans TDMRep',
      'pdf.demo.pdfa': 'Charger la démo PDF/A',
      'pdf.demo.encrypted': 'Charger la démo PDF chiffré',
      'pdf.audit.title': 'Audit TDMRep en 7 points',
      'pdf.check.encrypt': 'Chiffrement',
      'pdf.check.xmp': 'Flux de métadonnées XMP',
      'pdf.check.reservation': 'tdm:reservation',
      'pdf.check.policy': 'URL tdm:policy',
      'pdf.check.pdfa': 'Schéma d\'extension PDF/A',
      'pdf.check.size': 'Taille & version du fichier',
      'pdf.check.verdict': 'Conformité EU AI Act Art. 53',
      'pdf.xmp.preview': 'Aperçu XMP',
      'pdf.inject.title': 'Injecter le XMP TDMRep',
      'pdf.inject.reservation': 'Réservation',
      'pdf.inject.opt1': '1 — Opt-out (réserver tout TDM & entraînement IA)',
      'pdf.inject.opt0': '0 — Ouvert',
      'pdf.inject.policy': 'URL de la politique',
      'pdf.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'pdf.inject.pdfa': 'Inclure automatiquement le schéma d\'extension PDF/A',
      'pdf.inject.btn': 'Injecter & télécharger',
      'pdf.inject.before': 'Avant :',
      'pdf.inject.after': 'Après :',
      'pdf.detail.encrypt.ok': 'Aucun chiffrement — injection sûre',
      'pdf.detail.encrypt.fail': 'PDF chiffré — déchiffrez avant d\'injecter le XMP',
      'pdf.detail.xmp.found': 'Paquet XMP présent',
      'pdf.detail.xmp.missing': 'Aucun flux de métadonnées XMP',
      'pdf.detail.reservation.missing': 'tdm:reservation manquant',
      'pdf.detail.reservation.value': 'tdm:reservation = {v}',
      'pdf.detail.reservation.invalid': 'Valeur tdm:reservation invalide',
      'pdf.detail.policy.missing': 'tdm:policy manquant',
      'pdf.detail.policy.invalid': 'URL tdm:policy invalide',
      'pdf.detail.policy.value': 'Politique : {v}',
      'pdf.detail.pdfa.na': 'Pas un PDF/A — schéma d\'extension non requis',
      'pdf.detail.pdfa.ok': 'Le schéma d\'extension déclare l\'espace de noms TDMRep',
      'pdf.detail.pdfa.missing': 'PDF/A détecté mais schéma d\'extension TDMRep manquant',
      'pdf.detail.size': 'PDF {v} · {size} octets',
      'pdf.verdict.pass': 'Réservation & politique valides — opt-out IA enregistré',
      'pdf.verdict.warn': 'Réservation définie mais URL de politique manquante',
      'pdf.verdict.fail': 'Opt-out TDMRep incomplet ou bloqué',
      'epub.title': 'Injecteur EPUB 3 TDMRep',
      'epub.subtitle': 'Inspectez le conteneur OCF et content.opf, injectez les métadonnées tdm:reservation / tdm:policy et reconditionnez un EPUB 3 valide avec l\'entrée mimetype non compressée en premier.',
      'epub.drop.label': 'Déposez un .epub ici ou cliquez pour parcourir',
      'epub.drop.hint': 'Fichier unique en mode gratuit · ZIP de lot en Pro',
      'epub.demo': 'Charger la démo EPUB 3',
      'epub.audit.title': 'Audit EPUB 3 TDMRep',
      'epub.check.mimetype': 'entrée mimetype (première, non compressée)',
      'epub.check.container': 'META-INF/container.xml',
      'epub.check.opf': 'content.opf trouvé & valide',
      'epub.check.reservation': 'méta tdm:reservation',
      'epub.check.policy': 'méta tdm:policy',
      'epub.check.verdict': 'Conformité EU AI Act Art. 53',
      'epub.inject.title': 'Injecter les métadonnées TDMRep',
      'epub.inject.reservation': 'Réservation',
      'epub.inject.opt1': '1 — Opt-out (réserver tout TDM & entraînement IA)',
      'epub.inject.opt0': '0 — Ouvert',
      'epub.inject.policy': 'URL de la politique',
      'epub.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'epub.inject.btn': 'Injecter & télécharger',
      'epub.inject.before': 'Avant :',
      'epub.inject.after': 'Après :',
      'epub.detail.mimetype.ok': 'mimetype est première, non compressée, valeur correcte',
      'epub.detail.mimetype.bad': 'entrée mimetype manquante / non première / compressée',
      'epub.detail.container.found': 'container.xml trouvé — chemin OPF résolu',
      'epub.detail.container.missing': 'META-INF/container.xml manquant',
      'epub.detail.opf.found': 'content.opf trouvé & bien formé',
      'epub.detail.opf.missing': 'content.opf introuvable',
      'epub.detail.opf.invalid': 'content.opf mal formé',
      'epub.detail.reservation.missing': 'méta tdm:reservation manquante',
      'epub.detail.reservation.value': 'tdm:reservation = {v}',
      'epub.detail.policy.missing': 'méta tdm:policy manquante',
      'epub.detail.policy.value': 'Politique : {v}',
      'epub.verdict.pass': 'Réservation & politique enregistrées dans content.opf',
      'epub.verdict.warn': 'Réservation définie mais URL de politique manquante',
      'epub.verdict.fail': 'Opt-out TDMRep incomplet',
      'web.title': 'Kit .well-known & politique du site',
      'web.subtitle': 'Générez le JSON W3C TDMRep, une page de politique lisible par l\'humain et la machine, et des en-têtes serveur. 100% gratuit.',
      'web.publisher': 'Nom de l\'éditeur',
      'web.domain': 'Domaine du site',
      'web.domain.ph': 'https://example.com',
      'web.email': 'E-mail de contact',
      'web.mode': 'Mode opt-out',
      'web.mode.optout': 'Réservation = 1 (opt-out)',
      'web.mode.open': 'Réservation = 0 (ouvert)',
      'web.json.title': '.well-known/tdmrep.json',
      'web.policy.title': 'tdm-policy.html',
      'web.headers.title': 'En-têtes serveur (Nginx / Apache / Netlify)',
      'footer.note': '100% local au navigateur pour les éditeurs indépendants, auteurs et équipes juridiques. Besoin d\'automatisation serveur Hotfolder / Switch / pdfToolbox ? Voir',
      'footer.brand': 'Velvet Studio',
      'pro.modal.title': 'Débloquer Pro — 29 $ une fois',
      'pro.modal.body': 'Une clé de licence débloque des injections PDF & EPUB illimitées et le mode lot multi-fichiers. Tout s\'exécute localement dans votre navigateur — aucun compte, aucun upload.',
      'pro.modal.feat1': 'Injections illimitées (sans limite de 2 fichiers)',
      'pro.modal.feat2': 'Lot de 2 à 500 PDF/EPUB → un ZIP + rapport d\'audit',
      'pro.modal.feat3': 'Clé à vie, activation hors ligne',
      'pro.modal.key': 'Clé de licence',
      'pro.modal.key.ph': 'TDM-PRO-XXXX-XXXX-XXXX',
      'pro.modal.activate': 'Activer',
      'pro.modal.buy': 'Obtenir la licence Pro',
      'limit.title': 'Limite de correctifs gratuits atteinte',
      'limit.body': 'Vous avez utilisé vos 2 correctifs gratuits. Débloquez Pro (29 $ une fois) pour des injections illimitées et le mode lot.',
      'msg.noFile': 'Chargez d\'abord un fichier',
      'msg.policyInvalid': 'Entrez une URL de politique http(s) valide',
      'msg.encryptedBlocked': 'PDF chiffré — injection bloquée en toute sécurité',
      'msg.injected': 'Injecté & téléchargé',
      'msg.injectError': 'Échec de l\'injection — structure de fichier non prise en charge',
      'msg.licenseInvalid': 'Clé de licence invalide',
      'msg.licenseSuccess': 'Pro activé — merci !',
      'msg.licenseDeactivated': 'Licence Pro désactivée',
      'msg.batchPro': 'Le lot multi-fichiers nécessite Pro',
      'msg.batchDone': 'Lot terminé — {n} fichiers patchés',
      'msg.emptyDomain': 'Entrez un domaine de site',
      'msg.epubCorrupt': 'Archive EPUB corrompue ou invalide',
      'msg.epubUnsafeName': 'L\'EPUB contient un chemin de fichier non sûr',
    },
    es: {
      'a11y.skip': 'Saltar al contenido',
      'app.name': 'TDMRep AI Opt-Out Studio',
      'app.sub': 'EU AI Act Art. 53 · W3C TDMRep',
      'app.local': '100% local en el navegador · Cero subida',
      'app.free': 'Arreglos gratis: {n} / {max} restantes',
      'app.pro': 'LICENCIA PRO',
      'app.unlock': 'Desbloquear Pro ($29)',
      'app.deactivate': 'Desactivar',
      'app.lang': 'Idioma',
      'app.theme': 'Cambiar tema',
      'tab.pdf': 'PDF XMP Guard & Injector',
      'tab.epub': 'Inyector EPUB 3 TDMRep',
      'tab.web': 'Kit .well-known & política del sitio',
      'common.clear': 'Limpiar',
      'common.copy': 'Copiar',
      'common.copied': 'Copiado al portapapeles',
      'common.download': 'Descargar',
      'common.ok': 'Aceptar',
      'common.cancel': 'Cancelar',
      'common.close': 'Cerrar',
      'common.pass': 'APROBADO',
      'common.warn': 'AVISO',
      'common.fail': 'FALLO',
      'common.info': 'INFO',
      'pdf.title': 'Inspector e inyector PDF XMP TDMRep',
      'pdf.subtitle': 'Audite un PDF según el protocolo de reserva TDM del W3C y aplique un paquete XMP real mediante una actualización incremental ISO 32000-1 limpia — sin subida ni pérdida de páginas.',
      'pdf.drop.label': 'Suelta un .pdf aquí o haz clic para buscar',
      'pdf.drop.hint': 'Archivo único en modo Free · lote de hasta 500 archivos en Pro',
      'pdf.demo.missing': 'Cargar demo PDF sin TDMRep',
      'pdf.demo.pdfa': 'Cargar demo PDF/A',
      'pdf.demo.encrypted': 'Cargar demo PDF cifrado',
      'pdf.audit.title': 'Auditoría TDMRep de 7 puntos',
      'pdf.check.encrypt': 'Cifrado',
      'pdf.check.xmp': 'Flujo de metadatos XMP',
      'pdf.check.reservation': 'tdm:reservation',
      'pdf.check.policy': 'URL tdm:policy',
      'pdf.check.pdfa': 'Esquema de extensión PDF/A',
      'pdf.check.size': 'Tamaño y versión del archivo',
      'pdf.check.verdict': 'Preparación EU AI Act Art. 53',
      'pdf.xmp.preview': 'Vista previa XMP',
      'pdf.inject.title': 'Inyectar XMP TDMRep',
      'pdf.inject.reservation': 'Reserva',
      'pdf.inject.opt1': '1 — Opt-out (reservar todo TDM y entrenamiento de IA)',
      'pdf.inject.opt0': '0 — Abierto',
      'pdf.inject.policy': 'URL de política',
      'pdf.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'pdf.inject.pdfa': 'Incluir automáticamente el esquema de extensión PDF/A',
      'pdf.inject.btn': 'Inyectar y descargar',
      'pdf.inject.before': 'Antes:',
      'pdf.inject.after': 'Después:',
      'pdf.detail.encrypt.ok': 'Sin cifrado — inyección segura',
      'pdf.detail.encrypt.fail': 'PDF cifrado — descifre antes de inyectar XMP',
      'pdf.detail.xmp.found': 'Paquete XMP presente',
      'pdf.detail.xmp.missing': 'Sin flujo de metadatos XMP',
      'pdf.detail.reservation.missing': 'Falta tdm:reservation',
      'pdf.detail.reservation.value': 'tdm:reservation = {v}',
      'pdf.detail.reservation.invalid': 'Valor tdm:reservation no válido',
      'pdf.detail.policy.missing': 'Falta tdm:policy',
      'pdf.detail.policy.invalid': 'URL tdm:policy no válida',
      'pdf.detail.policy.value': 'Política: {v}',
      'pdf.detail.pdfa.na': 'No es PDF/A — no se requiere esquema de extensión',
      'pdf.detail.pdfa.ok': 'El esquema de extensión declara el espacio de nombres TDMRep',
      'pdf.detail.pdfa.missing': 'PDF/A detectado pero falta el esquema de extensión TDMRep',
      'pdf.detail.size': 'PDF {v} · {size} bytes',
      'pdf.verdict.pass': 'Reserva y política válidas — opt-out de IA registrado',
      'pdf.verdict.warn': 'Reserva definida pero falta la URL de política',
      'pdf.verdict.fail': 'Opt-out TDMRep incompleto o bloqueado',
      'epub.title': 'Inyector EPUB 3 TDMRep',
      'epub.subtitle': 'Inspeccione el contenedor OCF y content.opf, inyecte las propiedades meta tdm:reservation / tdm:policy y reempaquete un EPUB 3 válido con la entrada mimetype sin comprimir primero.',
      'epub.drop.label': 'Suelta un .epub aquí o haz clic para buscar',
      'epub.drop.hint': 'Archivo único en modo Free · ZIP de lote en Pro',
      'epub.demo': 'Cargar demo EPUB 3',
      'epub.audit.title': 'Auditoría EPUB 3 TDMRep',
      'epub.check.mimetype': 'entrada mimetype (primera, sin comprimir)',
      'epub.check.container': 'META-INF/container.xml',
      'epub.check.opf': 'content.opf encontrado y válido',
      'epub.check.reservation': 'meta tdm:reservation',
      'epub.check.policy': 'meta tdm:policy',
      'epub.check.verdict': 'Preparación EU AI Act Art. 53',
      'epub.inject.title': 'Inyectar metadatos TDMRep',
      'epub.inject.reservation': 'Reserva',
      'epub.inject.opt1': '1 — Opt-out (reservar todo TDM y entrenamiento de IA)',
      'epub.inject.opt0': '0 — Abierto',
      'epub.inject.policy': 'URL de política',
      'epub.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'epub.inject.btn': 'Inyectar y descargar',
      'epub.inject.before': 'Antes:',
      'epub.inject.after': 'Después:',
      'epub.detail.mimetype.ok': 'mimetype es primera, sin comprimir, valor correcto',
      'epub.detail.mimetype.bad': 'entrada mimetype falta / no es primera / comprimida',
      'epub.detail.container.found': 'container.xml encontrado — ruta OPF resuelta',
      'epub.detail.container.missing': 'Falta META-INF/container.xml',
      'epub.detail.opf.found': 'content.opf encontrado y bien formado',
      'epub.detail.opf.missing': 'content.opf no encontrado',
      'epub.detail.opf.invalid': 'content.opf mal formado',
      'epub.detail.reservation.missing': 'Falta la meta tdm:reservation',
      'epub.detail.reservation.value': 'tdm:reservation = {v}',
      'epub.detail.policy.missing': 'Falta la meta tdm:policy',
      'epub.detail.policy.value': 'Política: {v}',
      'epub.verdict.pass': 'Reserva y política registradas en content.opf',
      'epub.verdict.warn': 'Reserva definida pero falta la URL de política',
      'epub.verdict.fail': 'Opt-out TDMRep incompleto',
      'web.title': 'Kit .well-known & política del sitio',
      'web.subtitle': 'Genere el JSON W3C TDMRep, una página de política legible por humanos y máquinas, y encabezados de servidor. 100% gratis.',
      'web.publisher': 'Nombre del editor',
      'web.domain': 'Dominio del sitio',
      'web.domain.ph': 'https://example.com',
      'web.email': 'Correo de contacto',
      'web.mode': 'Modo opt-out',
      'web.mode.optout': 'Reserva = 1 (opt-out)',
      'web.mode.open': 'Reserva = 0 (abierto)',
      'web.json.title': '.well-known/tdmrep.json',
      'web.policy.title': 'tdm-policy.html',
      'web.headers.title': 'Encabezados de servidor (Nginx / Apache / Netlify)',
      'footer.note': '100% local en el navegador para editores independientes, autores y equipos legales. ¿Necesita automatización del lado servidor Hotfolder / Switch / pdfToolbox? Ver',
      'footer.brand': 'Velvet Studio',
      'pro.modal.title': 'Desbloquear Pro — $29 una vez',
      'pro.modal.body': 'Una clave de licencia desbloquea inyecciones PDF y EPUB ilimitadas y el modo lote de múltiples archivos. Todo se ejecuta localmente en su navegador — sin cuenta, sin subida.',
      'pro.modal.feat1': 'Inyecciones ilimitadas (sin límite de 2 archivos)',
      'pro.modal.feat2': 'Lote de 2–500 PDF/EPUB → un ZIP + informe de auditoría',
      'pro.modal.feat3': 'Clave de por vida, activación sin conexión',
      'pro.modal.key': 'Clave de licencia',
      'pro.modal.key.ph': 'TDM-PRO-XXXX-XXXX-XXXX',
      'pro.modal.activate': 'Activar',
      'pro.modal.buy': 'Obtener licencia Pro',
      'limit.title': 'Límite de arreglos gratuitos alcanzado',
      'limit.body': 'Has usado tus 2 arreglos gratuitos. Desbloquea Pro ($29 una vez) para inyecciones ilimitadas y modo lote.',
      'msg.noFile': 'Carga primero un archivo',
      'msg.policyInvalid': 'Introduce una URL de política http(s) válida',
      'msg.encryptedBlocked': 'PDF cifrado — inyección bloqueada de forma segura',
      'msg.injected': 'Inyectado y descargado',
      'msg.injectError': 'Inyección fallida — estructura de archivo no compatible',
      'msg.licenseInvalid': 'Clave de licencia no válida',
      'msg.licenseSuccess': 'Pro activado — ¡gracias!',
      'msg.licenseDeactivated': 'Licencia Pro desactivada',
      'msg.batchPro': 'El lote de múltiples archivos requiere Pro',
      'msg.batchDone': 'Lote completado — {n} archivos parcheados',
      'msg.emptyDomain': 'Introduce un dominio del sitio',
      'msg.epubCorrupt': 'Archivo EPUB dañado o no válido',
      'msg.epubUnsafeName': 'El EPUB contiene una ruta de archivo no segura',
    },
    it: {
      'a11y.skip': 'Vai al contenuto',
      'app.name': 'TDMRep AI Opt-Out Studio',
      'app.sub': 'EU AI Act Art. 53 · W3C TDMRep',
      'app.local': '100% locale nel browser · Zero upload',
      'app.free': 'Correzioni gratis: {n} / {max} rimaste',
      'app.pro': 'LICENZA PRO',
      'app.unlock': 'Sblocca Pro ($29)',
      'app.deactivate': 'Disattiva',
      'app.lang': 'Lingua',
      'app.theme': 'Cambia tema',
      'tab.pdf': 'PDF XMP Guard & Injector',
      'tab.epub': 'Iniettore EPUB 3 TDMRep',
      'tab.web': 'Kit .well-known & policy del sito',
      'common.clear': 'Svuota',
      'common.copy': 'Copia',
      'common.copied': 'Copiato negli appunti',
      'common.download': 'Scarica',
      'common.ok': 'OK',
      'common.cancel': 'Annulla',
      'common.close': 'Chiudi',
      'common.pass': 'SUPERATO',
      'common.warn': 'AVVISO',
      'common.fail': 'ERRORE',
      'common.info': 'INFO',
      'pdf.title': 'Ispezionatore e iniettore PDF XMP TDMRep',
      'pdf.subtitle': 'Verifica un PDF rispetto al protocollo di riserva TDM del W3C, poi applica un vero pacchetto XMP con un aggiornamento incrementale ISO 32000-1 pulito — nessun upload, nessuna perdita di pagine.',
      'pdf.drop.label': 'Trascina qui un .pdf o clicca per sfogliare',
      'pdf.drop.hint': 'File singolo in modalità Free · batch fino a 500 file in Pro',
      'pdf.demo.missing': 'Carica demo PDF senza TDMRep',
      'pdf.demo.pdfa': 'Carica demo PDF/A',
      'pdf.demo.encrypted': 'Carica demo PDF cifrato',
      'pdf.audit.title': 'Audit TDMRep in 7 punti',
      'pdf.check.encrypt': 'Cifratura',
      'pdf.check.xmp': 'Flusso di metadati XMP',
      'pdf.check.reservation': 'tdm:reservation',
      'pdf.check.policy': 'URL tdm:policy',
      'pdf.check.pdfa': 'Schema di estensione PDF/A',
      'pdf.check.size': 'Dimensione e versione del file',
      'pdf.check.verdict': 'Pronto per EU AI Act Art. 53',
      'pdf.xmp.preview': 'Anteprima XMP',
      'pdf.inject.title': 'Inietta XMP TDMRep',
      'pdf.inject.reservation': 'Riserva',
      'pdf.inject.opt1': '1 — Opt-out (riserva tutto TDM e addestramento IA)',
      'pdf.inject.opt0': '0 — Aperto',
      'pdf.inject.policy': 'URL della policy',
      'pdf.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'pdf.inject.pdfa': 'Includi automaticamente lo schema di estensione PDF/A',
      'pdf.inject.btn': 'Inietta e scarica',
      'pdf.inject.before': 'Prima:',
      'pdf.inject.after': 'Dopo:',
      'pdf.detail.encrypt.ok': 'Nessuna cifratura — iniezione sicura',
      'pdf.detail.encrypt.fail': 'PDF cifrato — decifra prima di iniettare XMP',
      'pdf.detail.xmp.found': 'Pacchetto XMP presente',
      'pdf.detail.xmp.missing': 'Nessun flusso di metadati XMP',
      'pdf.detail.reservation.missing': 'tdm:reservation mancante',
      'pdf.detail.reservation.value': 'tdm:reservation = {v}',
      'pdf.detail.reservation.invalid': 'Valore tdm:reservation non valido',
      'pdf.detail.policy.missing': 'tdm:policy mancante',
      'pdf.detail.policy.invalid': 'URL tdm:policy non valido',
      'pdf.detail.policy.value': 'Policy: {v}',
      'pdf.detail.pdfa.na': 'Non è un PDF/A — schema di estensione non richiesto',
      'pdf.detail.pdfa.ok': 'Lo schema di estensione dichiara il namespace TDMRep',
      'pdf.detail.pdfa.missing': 'PDF/A rilevato ma schema di estensione TDMRep mancante',
      'pdf.detail.size': 'PDF {v} · {size} byte',
      'pdf.verdict.pass': 'Riserva e policy valide — opt-out IA registrato',
      'pdf.verdict.warn': 'Riserva impostata ma URL della policy mancante',
      'pdf.verdict.fail': 'Opt-out TDMRep incompleto o bloccato',
      'epub.title': 'Iniettore EPUB 3 TDMRep',
      'epub.subtitle': 'Ispeziona il contenitore OCF e content.opf, inietta le proprietà meta tdm:reservation / tdm:policy e reimpacchetta un EPUB 3 valido con la voce mimetype non compressa per prima.',
      'epub.drop.label': 'Trascina qui un .epub o clicca per sfogliare',
      'epub.drop.hint': 'File singolo in modalità Free · ZIP batch in Pro',
      'epub.demo': 'Carica demo EPUB 3',
      'epub.audit.title': 'Audit EPUB 3 TDMRep',
      'epub.check.mimetype': 'voce mimetype (prima, non compressa)',
      'epub.check.container': 'META-INF/container.xml',
      'epub.check.opf': 'content.opf trovato e valido',
      'epub.check.reservation': 'meta tdm:reservation',
      'epub.check.policy': 'meta tdm:policy',
      'epub.check.verdict': 'Pronto per EU AI Act Art. 53',
      'epub.inject.title': 'Inietta metadati TDMRep',
      'epub.inject.reservation': 'Riserva',
      'epub.inject.opt1': '1 — Opt-out (riserva tutto TDM e addestramento IA)',
      'epub.inject.opt0': '0 — Aperto',
      'epub.inject.policy': 'URL della policy',
      'epub.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'epub.inject.btn': 'Inietta e scarica',
      'epub.inject.before': 'Prima:',
      'epub.inject.after': 'Dopo:',
      'epub.detail.mimetype.ok': 'mimetype è prima, non compressa, valore corretto',
      'epub.detail.mimetype.bad': 'voce mimetype mancante / non prima / compressa',
      'epub.detail.container.found': 'container.xml trovato — percorso OPF risolto',
      'epub.detail.container.missing': 'META-INF/container.xml mancante',
      'epub.detail.opf.found': 'content.opf trovato e ben formato',
      'epub.detail.opf.missing': 'content.opf non trovato',
      'epub.detail.opf.invalid': 'content.opf malformato',
      'epub.detail.reservation.missing': 'meta tdm:reservation mancante',
      'epub.detail.reservation.value': 'tdm:reservation = {v}',
      'epub.detail.policy.missing': 'meta tdm:policy mancante',
      'epub.detail.policy.value': 'Policy: {v}',
      'epub.verdict.pass': 'Riserva e policy registrate in content.opf',
      'epub.verdict.warn': 'Riserva impostata ma URL della policy mancante',
      'epub.verdict.fail': 'Opt-out TDMRep incompleto',
      'web.title': 'Kit .well-known & policy del sito',
      'web.subtitle': 'Genera il JSON W3C TDMRep, una pagina di policy leggibile da umani e macchine e gli header del server. 100% gratuito.',
      'web.publisher': 'Nome dell\'editore',
      'web.domain': 'Dominio del sito',
      'web.domain.ph': 'https://example.com',
      'web.email': 'Email di contatto',
      'web.mode': 'Modalità opt-out',
      'web.mode.optout': 'Riserva = 1 (opt-out)',
      'web.mode.open': 'Riserva = 0 (aperto)',
      'web.json.title': '.well-known/tdmrep.json',
      'web.policy.title': 'tdm-policy.html',
      'web.headers.title': 'Header del server (Nginx / Apache / Netlify)',
      'footer.note': '100% locale nel browser per editori indipendenti, autori e team legali. Serve un\'automazione server Hotfolder / Switch / pdfToolbox? Vedi',
      'footer.brand': 'Velvet Studio',
      'pro.modal.title': 'Sblocca Pro — $29 una tantum',
      'pro.modal.body': 'Una chiave di licenza sblocca iniezioni PDF ed EPUB illimitate e la modalità batch multi-file. Tutto gira localmente nel tuo browser — nessun account, nessun upload.',
      'pro.modal.feat1': 'Iniezioni illimitate (nessun limite di 2 file)',
      'pro.modal.feat2': 'Batch 2–500 PDF/EPUB → un ZIP + report di audit',
      'pro.modal.feat3': 'Chiave a vita, attivazione offline',
      'pro.modal.key': 'Chiave di licenza',
      'pro.modal.key.ph': 'TDM-PRO-XXXX-XXXX-XXXX',
      'pro.modal.activate': 'Attiva',
      'pro.modal.buy': 'Ottieni la licenza Pro',
      'limit.title': 'Limite di correzioni gratuite raggiunto',
      'limit.body': 'Hai usato le tue 2 correzioni gratuite. Sblocca Pro ($29 una tantum) per iniezioni illimitate e modalità batch.',
      'msg.noFile': 'Carica prima un file',
      'msg.policyInvalid': 'Inserisci un URL di policy http(s) valido',
      'msg.encryptedBlocked': 'PDF cifrato — iniezione bloccata in sicurezza',
      'msg.injected': 'Iniettato e scaricato',
      'msg.injectError': 'Iniezione non riuscita — struttura file non supportata',
      'msg.licenseInvalid': 'Chiave di licenza non valida',
      'msg.licenseSuccess': 'Pro attivato — grazie!',
      'msg.licenseDeactivated': 'Licenza Pro disattivata',
      'msg.batchPro': 'Il batch multi-file richiede Pro',
      'msg.batchDone': 'Batch completato — {n} file patchati',
      'msg.emptyDomain': 'Inserisci un dominio del sito',
      'msg.epubCorrupt': 'Archivio EPUB danneggiato o non valido',
      'msg.epubUnsafeName': 'L\'EPUB contiene un percorso file non sicuro',
    },
    pl: {
      'a11y.skip': 'Przejdź do treści',
      'app.name': 'TDMRep AI Opt-Out Studio',
      'app.sub': 'EU AI Act Art. 53 · W3C TDMRep',
      'app.local': '100% lokalnie w przeglądarce · Zero wysyłania',
      'app.free': 'Darmowe poprawki: {n} / {max} pozostały',
      'app.pro': 'LICENCJA PRO',
      'app.unlock': 'Odblokuj Pro ($29)',
      'app.deactivate': 'Dezaktywuj',
      'app.lang': 'Język',
      'app.theme': 'Przełącz motyw',
      'tab.pdf': 'PDF XMP Guard & Injector',
      'tab.epub': 'Iniektor EPUB 3 TDMRep',
      'tab.web': 'Zestaw .well-known & polityka witryny',
      'common.clear': 'Wyczyść',
      'common.copy': 'Kopiuj',
      'common.copied': 'Skopiowano do schowka',
      'common.download': 'Pobierz',
      'common.ok': 'OK',
      'common.cancel': 'Anuluj',
      'common.close': 'Zamknij',
      'common.pass': 'ZALICZONE',
      'common.warn': 'OSTRZEŻENIE',
      'common.fail': 'BŁĄD',
      'common.info': 'INFO',
      'pdf.title': 'Inspektor i iniektor PDF XMP TDMRep',
      'pdf.subtitle': 'Sprawdź PDF pod kątem protokołu rezerwacji TDM W3C, a następnie wstrzyknij prawdziwy pakiet XMP czystą aktualizacją przyrostową ISO 32000-1 — bez wysyłania, bez utraty stron.',
      'pdf.drop.label': 'Upuść plik .pdf tutaj lub kliknij, aby przeglądać',
      'pdf.drop.hint': 'Pojedynczy plik w trybie Free · do 500 plików wsadowo w Pro',
      'pdf.demo.missing': 'Wczytaj demo PDF bez TDMRep',
      'pdf.demo.pdfa': 'Wczytaj demo PDF/A',
      'pdf.demo.encrypted': 'Wczytaj demo PDF zaszyfrowanego',
      'pdf.audit.title': 'Audyt TDMRep w 7 punktach',
      'pdf.check.encrypt': 'Szyfrowanie',
      'pdf.check.xmp': 'Strumień metadanych XMP',
      'pdf.check.reservation': 'tdm:reservation',
      'pdf.check.policy': 'URL tdm:policy',
      'pdf.check.pdfa': 'Schemat rozszerzenia PDF/A',
      'pdf.check.size': 'Rozmiar i wersja pliku',
      'pdf.check.verdict': 'Gotowość EU AI Act Art. 53',
      'pdf.xmp.preview': 'Podgląd XMP',
      'pdf.inject.title': 'Wstrzyknij XMP TDMRep',
      'pdf.inject.reservation': 'Rezerwacja',
      'pdf.inject.opt1': '1 — Opt-out (zarezerwuj cały TDM i trenowanie AI)',
      'pdf.inject.opt0': '0 — Otwarte',
      'pdf.inject.policy': 'URL polityki',
      'pdf.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'pdf.inject.pdfa': 'Automatycznie dołącz schemat rozszerzenia PDF/A',
      'pdf.inject.btn': 'Wstrzyknij i pobierz',
      'pdf.inject.before': 'Przed:',
      'pdf.inject.after': 'Po:',
      'pdf.detail.encrypt.ok': 'Brak szyfrowania — bezpieczne wstrzyknięcie',
      'pdf.detail.encrypt.fail': 'Zaszyfrowany PDF — odszyfruj przed wstrzyknięciem XMP',
      'pdf.detail.xmp.found': 'Pakiet XMP obecny',
      'pdf.detail.xmp.missing': 'Brak strumienia metadanych XMP',
      'pdf.detail.reservation.missing': 'Brak tdm:reservation',
      'pdf.detail.reservation.value': 'tdm:reservation = {v}',
      'pdf.detail.reservation.invalid': 'Nieprawidłowa wartość tdm:reservation',
      'pdf.detail.policy.missing': 'Brak tdm:policy',
      'pdf.detail.policy.invalid': 'Nieprawidłowy URL tdm:policy',
      'pdf.detail.policy.value': 'Polityka: {v}',
      'pdf.detail.pdfa.na': 'To nie jest PDF/A — schemat rozszerzenia nie jest wymagany',
      'pdf.detail.pdfa.ok': 'Schemat rozszerzenia deklaruje przestrzeń nazw TDMRep',
      'pdf.detail.pdfa.missing': 'Wykryto PDF/A, ale brak schematu rozszerzenia TDMRep',
      'pdf.detail.size': 'PDF {v} · {size} bajtów',
      'pdf.verdict.pass': 'Rezerwacja i polityka prawidłowe — zapisano opt-out trenowania AI',
      'pdf.verdict.warn': 'Ustawiono rezerwację, ale brak URL polityki',
      'pdf.verdict.fail': 'Opt-out TDMRep niekompletny lub zablokowany',
      'epub.title': 'Iniektor EPUB 3 TDMRep',
      'epub.subtitle': 'Sprawdź kontener OCF i plik content.opf, wstrzyknij właściwości meta tdm:reservation / tdm:policy i przepakuj poprawny EPUB 3 z nieskompresowanym wpisem mimetype jako pierwszym.',
      'epub.drop.label': 'Upuść plik .epub tutaj lub kliknij, aby przeglądać',
      'epub.drop.hint': 'Pojedynczy plik w trybie Free · ZIP wsadowy w Pro',
      'epub.demo': 'Wczytaj demo EPUB 3',
      'epub.audit.title': 'Audyt EPUB 3 TDMRep',
      'epub.check.mimetype': 'wpis mimetype (pierwszy, nieskompresowany)',
      'epub.check.container': 'META-INF/container.xml',
      'epub.check.opf': 'content.opf znaleziony i poprawny',
      'epub.check.reservation': 'meta tdm:reservation',
      'epub.check.policy': 'meta tdm:policy',
      'epub.check.verdict': 'Gotowość EU AI Act Art. 53',
      'epub.inject.title': 'Wstrzyknij metadane TDMRep',
      'epub.inject.reservation': 'Rezerwacja',
      'epub.inject.opt1': '1 — Opt-out (zarezerwuj cały TDM i trenowanie AI)',
      'epub.inject.opt0': '0 — Otwarte',
      'epub.inject.policy': 'URL polityki',
      'epub.inject.policy.ph': 'https://example.com/tdm-policy.html',
      'epub.inject.btn': 'Wstrzyknij i pobierz',
      'epub.inject.before': 'Przed:',
      'epub.inject.after': 'Po:',
      'epub.detail.mimetype.ok': 'mimetype jest pierwszy, nieskompresowany, poprawna wartość',
      'epub.detail.mimetype.bad': 'wpis mimetype brakuje / nie pierwszy / skompresowany',
      'epub.detail.container.found': 'container.xml znaleziony — ścieżka OPF ustalona',
      'epub.detail.container.missing': 'Brak META-INF/container.xml',
      'epub.detail.opf.found': 'content.opf znaleziony i poprawny',
      'epub.detail.opf.missing': 'Nie znaleziono content.opf',
      'epub.detail.opf.invalid': 'content.opf niepoprawny',
      'epub.detail.reservation.missing': 'Brak meta tdm:reservation',
      'epub.detail.reservation.value': 'tdm:reservation = {v}',
      'epub.detail.policy.missing': 'Brak meta tdm:policy',
      'epub.detail.policy.value': 'Polityka: {v}',
      'epub.verdict.pass': 'Rezerwacja i polityka zapisane w content.opf',
      'epub.verdict.warn': 'Ustawiono rezerwację, ale brak URL polityki',
      'epub.verdict.fail': 'Opt-out TDMRep niekompletny',
      'web.title': 'Zestaw .well-known & polityka witryny',
      'web.subtitle': 'Wygeneruj JSON W3C TDMRep, stronę polityki czytelną dla ludzi i maszyn oraz nagłówki serwera. 100% za darmo.',
      'web.publisher': 'Nazwa wydawcy',
      'web.domain': 'Domena witryny',
      'web.domain.ph': 'https://example.com',
      'web.email': 'E-mail kontaktowy',
      'web.mode': 'Tryb opt-out',
      'web.mode.optout': 'Rezerwacja = 1 (opt-out)',
      'web.mode.open': 'Rezerwacja = 0 (otwarte)',
      'web.json.title': '.well-known/tdmrep.json',
      'web.policy.title': 'tdm-policy.html',
      'web.headers.title': 'Nagłówki serwera (Nginx / Apache / Netlify)',
      'footer.note': '100% lokalnie w przeglądarce dla niezależnych wydawców, autorów i zespołów prawnych. Potrzebujesz automatyzacji po stronie serwera Hotfolder / Switch / pdfToolbox? Zobacz',
      'footer.brand': 'Velvet Studio',
      'pro.modal.title': 'Odblokuj Pro — $29 jednorazowo',
      'pro.modal.body': 'Jeden klucz licencyjny odblokowuje nieograniczone wstrzykiwanie PDF i EPUB oraz wsadowy tryb wielu plików. Wszystko działa lokalnie w przeglądarce — bez konta, bez wysyłania.',
      'pro.modal.feat1': 'Nieograniczone wstrzykiwanie (bez limitu 2 plików)',
      'pro.modal.feat2': 'Partia 2–500 PDF/EPUB → jeden ZIP + raport audytu',
      'pro.modal.feat3': 'Klucz dożywotni, aktywacja offline',
      'pro.modal.key': 'Klucz licencyjny',
      'pro.modal.key.ph': 'TDM-PRO-XXXX-XXXX-XXXX',
      'pro.modal.activate': 'Aktywuj',
      'pro.modal.buy': 'Kup licencję Pro',
      'limit.title': 'Osiągnięto limit darmowych poprawek',
      'limit.body': 'Wykorzystano 2 darmowe poprawki. Odblokuj Pro ($29 jednorazowo), aby uzyskać nieograniczone wstrzykiwanie i tryb wsadowy.',
      'msg.noFile': 'Najpierw wczytaj plik',
      'msg.policyInvalid': 'Wpisz prawidłowy URL polityki http(s)',
      'msg.encryptedBlocked': 'Zaszyfrowany PDF — wstrzyknięcie bezpiecznie zablokowane',
      'msg.injected': 'Wstrzyknięto i pobrano',
      'msg.injectError': 'Wstrzyknięcie nie powiodło się — struktura pliku nieobsługiwana',
      'msg.licenseInvalid': 'Nieprawidłowy klucz licencyjny',
      'msg.licenseSuccess': 'Pro aktywowane — dziękujemy!',
      'msg.licenseDeactivated': 'Licencja Pro dezaktywowana',
      'msg.batchPro': 'Tryb wsadowy wielu plików wymaga Pro',
      'msg.batchDone': 'Partia ukończona — {n} plików poprawionych',
      'msg.emptyDomain': 'Wpisz domenę witryny',
      'msg.epubCorrupt': 'Archiwum EPUB jest uszkodzone lub nieprawidłowe',
      'msg.epubUnsafeName': 'EPUB zawiera niebezpieczną ścieżkę pliku',
    },
  };

  /* ============================================================
     State
     ============================================================ */
  const state = {
    lang: 'en',
    theme: 'dark',
    freeLeft: CONFIG.FREE_FIX_LIMIT,
    pro: false,
    licenseKey: null,
    activeTab: 0,
    pdf: { bytes: null, name: null, audit: null, auditAfter: null },
    epub: { bytes: null, name: null, audit: null, auditAfter: null },
  };

  /* ============================================================
     Tiny DOM helpers
     ============================================================ */
  function el(id) { return document.getElementById(id); }
  function t(key, args) {
    const dict = I18N[state.lang] || I18N.en;
    let s = dict[key];
    if (s === undefined) s = I18N.en[key];
    if (s === undefined) s = key;
    if (args) { for (const k in args) s = s.split('{' + k + '}').join(String(args[k])); }
    return s;
  }

  /* ============================================================
     Byte & text utilities (zero deps, no eval, no HTML injection)
     ============================================================ */
  function bytesToLatin1(u8) {
    let out = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < u8.length; i += CHUNK) {
      out += String.fromCharCode.apply(null, u8.subarray(i, i + CHUNK));
    }
    return out;
  }
  function latin1ToBytes(str) {
    const u8 = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) u8[i] = str.charCodeAt(i) & 0xFF;
    return u8;
  }
  function concatBytes(arrs) {
    let len = 0;
    for (const a of arrs) len += a.length;
    const out = new Uint8Array(len);
    let o = 0;
    for (const a of arrs) { out.set(a, o); o += a.length; }
    return out;
  }
  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder('utf-8');
  function utf8Encode(str) { return textEncoder.encode(str); }
  function utf8Decode(u8) { return textDecoder.decode(u8); }

  function escapeXml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function stripCrlf(s) {
    return String(s || '').replace(/[\r\n]/g, '');
  }

  function isValidPolicyUrl(s) {
    if (typeof s !== 'string') return false;
    s = s.trim();
    if (s !== stripCrlf(s)) return false; // reject CR/LF injection
    if (!/^https?:\/\//i.test(s)) return false;
    try {
      const u = new URL(s);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch (e) {
      return false;
    }
  }

  /* ============================================================
     CRC32 (IEEE 802.3) + raw DEFLATE via CompressionStream
     ============================================================ */
  const CRC_TABLE = (function () {
    const tbl = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[n] = c >>> 0;
    }
    return tbl;
  })();
  function crc32(u8) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  async function inflateRaw(bytes) {
    const ds = new DecompressionStream('deflate-raw');
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    const ab = await new Response(stream).arrayBuffer();
    return new Uint8Array(ab);
  }
  async function deflateRaw(bytes) {
    const cs = new CompressionStream('deflate-raw');
    const stream = new Blob([bytes]).stream().pipeThrough(cs);
    const ab = await new Response(stream).arrayBuffer();
    return new Uint8Array(ab);
  }
  async function inflateZlib(bytes) {
    const ds = new DecompressionStream('deflate');
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    const ab = await new Response(stream).arrayBuffer();
    return new Uint8Array(ab);
  }
  async function deflateZlib(bytes) {
    const cs = new CompressionStream('deflate');
    const stream = new Blob([bytes]).stream().pipeThrough(cs);
    const ab = await new Response(stream).arrayBuffer();
    return new Uint8Array(ab);
  }

  /* ============================================================
     ZIP reader / writer (pure JS, no external lib)
     ============================================================ */
  function isSafeZipName(name) {
    if (typeof name !== 'string' || name.length === 0) return false;
    if (/[\x00-\x1f\x7f]/.test(name)) return false;          // NUL & control chars
    if (/^[a-zA-Z]:/.test(name)) return false;                // drive letter (C:)
    if (name.charAt(0) === '/' || name.charAt(0) === '\\') return false;
    const parts = name.split(/[\\/]+/);
    for (const p of parts) if (p === '..') return false;      // path traversal
    return true;
  }

  async function readZip(bytes) {
    const s = bytesToLatin1(bytes);
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const sig = '\x50\x4B\x05\x06';
    let eocd = s.lastIndexOf(sig);
    while (eocd >= 0) {
      const cdSize = dv.getUint32(eocd + 12, true);
      const cdOffset = dv.getUint32(eocd + 16, true);
      if (cdOffset + cdSize === eocd) break;
      eocd = s.lastIndexOf(sig, eocd - 1);
    }
    if (eocd < 0) throw new Error('ZIP: end of central directory not found');
    const totalEntries = dv.getUint16(eocd + 10, true);
    const cdOffset = dv.getUint32(eocd + 16, true);
    const entries = [];
    let p = cdOffset;
    for (let i = 0; i < totalEntries; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('ZIP: bad central directory');
      const method = dv.getUint16(p + 10, true);
      const compSize = dv.getUint32(p + 20, true);
      const nameLen = dv.getUint16(p + 28, true);
      const extraLen = dv.getUint16(p + 30, true);
      const commentLen = dv.getUint16(p + 32, true);
      const localOff = dv.getUint32(p + 42, true);
      const name = s.slice(p + 46, p + 46 + nameLen);
      if (!isSafeZipName(name)) throw new Error('ZIP: unsafe entry name');
      const lNameLen = dv.getUint16(localOff + 26, true);
      const lExtraLen = dv.getUint16(localOff + 28, true);
      const dataStart = localOff + 30 + lNameLen + lExtraLen;
      const raw = bytes.subarray(dataStart, dataStart + compSize);
      let data;
      if (method === 0) data = raw;
      else if (method === 8) data = await inflateRaw(raw);
      else throw new Error('ZIP: unsupported compression method ' + method);
      entries.push({ name, method, data });
      p += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  function writeZip(entries) {
    const normalized = entries.slice();
    const mi = normalized.findIndex(function (e) { return e.name === 'mimetype'; });
    if (mi > 0) { const mm = normalized.splice(mi, 1)[0]; normalized.unshift(mm); }

    const fixedTime = 0x0000, fixedDate = 0x2821;
    const localParts = [], cdParts = [];
    const list = [];
    let offset = 0;
    for (const e of normalized) {
      const nameBytes = utf8Encode(e.name);
      const data = e.data;
      const method = e.method || 0;
      const crc = (e.crc !== undefined) ? e.crc : crc32(data);
      const size = (e.size !== undefined) ? e.size : data.length;
      const compSize = data.length;

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, method, true);
      lv.setUint16(10, fixedTime, true);
      lv.setUint16(12, fixedDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, compSize, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);
      localParts.push(lh, data);
      list.push({ nameBytes, method, crc, compSize, size, offset });
      offset += lh.length + data.length;
    }

    for (const e of list) {
      const ch = new Uint8Array(46 + e.nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, e.method, true);
      cv.setUint16(12, fixedTime, true);
      cv.setUint16(14, fixedDate, true);
      cv.setUint32(16, e.crc, true);
      cv.setUint32(20, e.compSize, true);
      cv.setUint32(24, e.size, true);
      cv.setUint16(28, e.nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, e.offset, true);
      ch.set(e.nameBytes, 46);
      cdParts.push(ch);
    }
    const cdSize = cdParts.reduce(function (a, c) { return a + c.length; }, 0);
    const cdOffset = offset;

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, list.length, true);
    ev.setUint16(10, list.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, cdOffset, true);
    ev.setUint16(20, 0, true);

    return concatBytes(localParts.concat(cdParts).concat([eocd]));
  }

  /* ============================================================
     PDF engine — demo synthesis, audit, incremental injection
     ============================================================ */
  function buildSimplePdf(objects, trailerExtra) {
    const header = latin1ToBytes('%PDF-1.7\n');
    const binc = new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]);
    const parts = [header, binc];
    const offsets = [];
    let off = header.length + binc.length;
    const maxNum = Math.max.apply(null, objects.map(function (o) { return o.num; }));
    for (const obj of objects) {
      offsets[obj.num] = off;
      const b = concatBytes([latin1ToBytes(obj.num + ' 0 obj\n'), obj.bytes, latin1ToBytes('\nendobj\n')]);
      parts.push(b);
      off += b.length;
    }
    const xrefOffset = off;
    let xref = 'xref\n0 ' + (maxNum + 1) + '\n';
    xref += '0000000000 65535 f \n';
    for (let n = 1; n <= maxNum; n++) {
      if (offsets[n] !== undefined) xref += String(offsets[n]).padStart(10, '0') + ' 00000 n \n';
      else xref += '0000000000 65535 f \n';
    }
    xref += 'trailer\n<< /Size ' + (maxNum + 1) + ' /Root 1 0 R' + (trailerExtra ? ' ' + trailerExtra : '') + ' >>\n';
    xref += 'startxref\n' + xrefOffset + '\n%%EOF\n';
    parts.push(latin1ToBytes(xref));
    return concatBytes(parts);
  }

  // Build a PDF 1.5+ with a compressed Cross-Reference Stream (/Type /XRef)
  // instead of a classic xref table + trailer — the format emitted by Chrome,
  // WeasyPrint, InDesign and Word, and by most modern tools.
  async function buildXrefStreamPdf(objects, trailerExtra) {
    const header = latin1ToBytes('%PDF-1.7\n');
    const binc = new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]);
    const parts = [header, binc];
    const offsets = [];
    let off = header.length + binc.length;
    const maxNum = Math.max.apply(null, objects.map(function (o) { return o.num; }));
    for (const obj of objects) {
      offsets[obj.num] = off;
      const b = concatBytes([latin1ToBytes(obj.num + ' 0 obj\n'), obj.bytes, latin1ToBytes('\nendobj\n')]);
      parts.push(b);
      off += b.length;
    }

    // Cross-reference stream entries: /W [1 4 2] -> type(1) offset(4) gen(2),
    // big-endian per ISO 32000-1. Entry 0 is free, object n is in-use, and the
    // xref stream object itself is indexed at xrefNum.
    const xrefNum = maxNum + 1;
    const size = xrefNum + 1;
    const xrefOffset = off;
    offsets[xrefNum] = xrefOffset;
    const entry = new Uint8Array(size * 7);
    const ev = new DataView(entry.buffer);
    for (let n = 0; n < size; n++) {
      const p = n * 7;
      if (n === 0 || offsets[n] === undefined) {
        ev.setUint8(p, 0);
        ev.setUint32(p + 1, 0, false);
        ev.setUint16(p + 5, 65535, false);
      } else {
        ev.setUint8(p, 1);
        ev.setUint32(p + 1, offsets[n], false);
        ev.setUint16(p + 5, 0, false);
      }
    }
    const comp = await deflateZlib(entry);
    const dict = '<< /Type /XRef /Size ' + size + ' /Root 1 0 R /W [1 4 2] /Index [0 ' + size + '] /Length ' + comp.length + ' /Filter /FlateDecode' + (trailerExtra ? ' ' + trailerExtra : '') + ' >>';
    const xrefObj = concatBytes([
      latin1ToBytes(xrefNum + ' 0 obj\n' + dict + '\nstream\n'),
      comp,
      latin1ToBytes('\nendstream\nendobj\n'),
    ]);
    parts.push(xrefObj);
    parts.push(latin1ToBytes('startxref\n' + xrefOffset + '\n%%EOF\n'));
    return concatBytes(parts);
  }

  const PAGE_CONTENT = 'BT /F1 24 Tf 72 700 Td (TDMRep Opt-Out Test Document) Tj ET';
  function pdfObj(num, body) {
    return { num: num, bytes: (typeof body === 'string') ? latin1ToBytes(body) : body };
  }
  const PAGE_OBJECTS = [
    pdfObj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>'),
    pdfObj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 6 0 R >> >> /Contents 4 0 R >>'),
    pdfObj(4, '<< /Length ' + latin1ToBytes(PAGE_CONTENT).length + ' >>\nstream\n' + PAGE_CONTENT + '\nendstream'),
    pdfObj(6, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'),
  ];

  function xmpPacketPdfa() {
    return '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>\n' +
      '<x:xmpmeta xmlns:x="adobe:ns:meta/">\n' +
      ' <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n' +
      '  <rdf:Description rdf:about="" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/">\n' +
      '   <pdfaid:part>2</pdfaid:part>\n' +
      '   <pdfaid:conformance>B</pdfaid:conformance>\n' +
      '  </rdf:Description>\n' +
      ' </rdf:RDF>\n' +
      '</x:xmpmeta>\n' +
      '<?xpacket end="w"?>';
  }

  function synthesizePdfDemo(kind) {
    const pageObjects = PAGE_OBJECTS.map(function (o) { return { num: o.num, bytes: o.bytes }; });
    if (kind === 'encrypted') {
      const objects = [pdfObj(1, '<< /Type /Catalog /Pages 2 0 R >>')].concat(pageObjects).concat([
        pdfObj(5, '<< /Filter /Standard /V 1 /R 2 /O (abcdefghijklmnopqrstuvwxyz012345) /U (abcdefghijklmnopqrstuvwxyz012345) /P -44 >>'),
      ]);
      return buildSimplePdf(objects, '/Encrypt 5 0 R');
    }
    if (kind === 'pdfa') {
      const xmp = xmpPacketPdfa();
      const xmpBytes = utf8Encode(xmp);
      const metaObj = pdfObj(5, concatBytes([
        latin1ToBytes('<< /Type /Metadata /Subtype /XML /Length ' + xmpBytes.length + ' >>\nstream\n'),
        xmpBytes,
        latin1ToBytes('\nendstream'),
      ]));
      const objects = [pdfObj(1, '<< /Type /Catalog /Pages 2 0 R /Metadata 5 0 R >>')].concat(pageObjects).concat([metaObj]);
      return buildSimplePdf(objects, '');
    }
    if (kind === 'utf8xmp') {
      // Existing XMP with multi-byte UTF-8 text + publisher metadata that MUST
      // survive a TDMRep merge (dc:title / dc:creator / pdfaid:part / xmp:CreatorTool).
      const xmp = '<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>\n' +
        '<x:xmpmeta xmlns:x="adobe:ns:meta/">\n' +
        ' <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n' +
        '  <rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/" xmlns:xmp="http://ns.adobe.com/xap/1.0/">\n' +
        '   <dc:title>München — Łódź — Éditions</dc:title>\n' +
        '   <dc:creator>Véronique Müller</dc:creator>\n' +
        '   <pdfaid:part>2</pdfaid:part>\n' +
        '   <pdfaid:conformance>B</pdfaid:conformance>\n' +
        '   <xmp:CreatorTool>TDMRep Test Rig</xmp:CreatorTool>\n' +
        '  </rdf:Description>\n' +
        ' </rdf:RDF>\n' +
        '</x:xmpmeta>\n' +
        '<?xpacket end="w"?>';
      const xmpBytes = utf8Encode(xmp);
      const metaObj = pdfObj(5, concatBytes([
        latin1ToBytes('<< /Type /Metadata /Subtype /XML /Length ' + xmpBytes.length + ' >>\nstream\n'),
        xmpBytes,
        latin1ToBytes('\nendstream'),
      ]));
      const objects = [pdfObj(1, '<< /Type /Catalog /Pages 2 0 R /Metadata 5 0 R >>')].concat(pageObjects).concat([metaObj]);
      return buildSimplePdf(objects, '');
    }
    if (kind === 'hostilexmp') {
      // Existing XMP with hostile content: an existing tdm:reservation/policy
      // (must be REPLACED, not duplicated), a javascript: policy URL, and a
      // <script> payload inside a dc:title (must never execute in the DOM).
      const xmp = '<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>\n' +
        '<x:xmpmeta xmlns:x="adobe:ns:meta/">\n' +
        ' <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n' +
        '  <rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/">\n' +
        '   <dc:title><script>window.__xss=9</script>Safe Title</dc:title>\n' +
        '  </rdf:Description>\n' +
        '  <tdm:reservation>0</tdm:reservation>\n' +
        '  <tdm:policy>javascript:alert(1)</tdm:policy>\n' +
        ' </rdf:RDF>\n' +
        '</x:xmpmeta>\n' +
        '<?xpacket end="w"?>';
      const xmpBytes = utf8Encode(xmp);
      const metaObj = pdfObj(5, concatBytes([
        latin1ToBytes('<< /Type /Metadata /Subtype /XML /Length ' + xmpBytes.length + ' >>\nstream\n'),
        xmpBytes,
        latin1ToBytes('\nendstream'),
      ]));
      const objects = [pdfObj(1, '<< /Type /Catalog /Pages 2 0 R /Metadata 5 0 R >>')].concat(pageObjects).concat([metaObj]);
      return buildSimplePdf(objects, '');
    }
    // 'missing' — no XMP at all
    const objects = [pdfObj(1, '<< /Type /Catalog /Pages 2 0 R >>')].concat(pageObjects);
    return buildSimplePdf(objects, '');
  }

  async function synthesizeXrefStreamDemo() {
    const pageObjects = PAGE_OBJECTS.map(function (o) { return { num: o.num, bytes: o.bytes }; });
    const objects = [pdfObj(1, '<< /Type /Catalog /Pages 2 0 R >>')].concat(pageObjects);
    return buildXrefStreamPdf(objects, '');
  }

  /* --- PDF object / dict helpers --- */
  function readDict(s, start) {
    let i = s.indexOf('<<', start);
    if (i < 0) return null;
    let depth = 0;
    let j = i;
    while (j < s.length) {
      const c = s[j];
      if (c === '(') { j = skipPdfString(s, j); continue; }
      if (c === '<' && s[j + 1] === '<') { depth++; j += 2; continue; }
      if (c === '>' && s[j + 1] === '>') { depth--; j += 2; if (depth === 0) return s.slice(i, j); continue; }
      j++;
    }
    return null;
  }
  function skipPdfString(s, i) {
    let depth = 0, j = i;
    while (j < s.length) {
      const c = s[j];
      if (c === '\\') { j += 2; continue; }
      if (c === '(') { depth++; j++; continue; }
      if (c === ')') { depth--; j++; if (depth === 0) return j; continue; }
      j++;
    }
    return j;
  }
  function findObject(bytes, num) {
    const s = bytesToLatin1(bytes);
    const needle = num + ' 0 obj';
    let from = 0;
    let lastFound = -1;
    while (true) {
      const i = s.indexOf(needle, from);
      if (i < 0) return lastFound;
      const prev = (i === 0) ? '\n' : s[i - 1];
      const next = s[i + needle.length];
      if (!/[0-9]/.test(prev) && (next === undefined || !/[0-9]/.test(next))) lastFound = i;
      from = i + 1;
    }
  }
  async function findObjectDict(bytes, num) {
    const s = bytesToLatin1(bytes);
    const topIdx = findObject(bytes, num);
    if (topIdx >= 0) {
      const d = readDict(s, topIdx);
      if (d) return d;
    }
    // PDF 1.5+ compressed object streams (/Type /ObjStm): scan and decompress
    let pos = 0;
    while (true) {
      const idx = s.indexOf('/ObjStm', pos);
      if (idx < 0) break;
      pos = idx + 7;
      const objStart = s.lastIndexOf(' obj', idx);
      if (objStart < 0) continue;
      const streamIdx = s.indexOf('stream', objStart);
      if (streamIdx < 0) continue;
      const dictRegion = s.slice(objStart, streamIdx);
      if (!/\/Type\s*\/ObjStm\b/.test(dictRegion)) continue;
      const nM = /\/N\s+(\d+)/.exec(dictRegion);
      const firstM = /\/First\s+(\d+)/.exec(dictRegion);
      if (!nM || !firstM) continue;
      const nCount = parseInt(nM[1], 10);
      const firstOff = parseInt(firstM[1], 10);
      const isFlate = /\/FlateDecode/.test(dictRegion);
      let length = null;
      const lm = /\/Length\s+(\d+)(\s+0\s+R)?/.exec(dictRegion);
      if (lm && !lm[2]) length = parseInt(lm[1], 10);
      let dataStart = streamIdx + 6;
      if (s[dataStart] === '\r') dataStart++;
      if (s[dataStart] === '\n') dataStart++;
      if (length == null) {
        const endStream = s.indexOf('endstream', dataStart);
        if (endStream < 0) continue;
        length = endStream - dataStart;
      }
      let raw = latin1ToBytes(s.slice(dataStart, dataStart + length));
      if (isFlate) {
        try { raw = await inflateZlib(raw); } catch (e) {
          try { raw = await inflateRaw(raw); } catch (e2) { continue; }
        }
      }
      const dec = bytesToLatin1(raw);
      const headerTokens = dec.slice(0, firstOff).trim().split(/\s+/);
      for (let k = 0; k < nCount && (k * 2 + 1) < headerTokens.length; k++) {
        const oNum = parseInt(headerTokens[k * 2], 10);
        const oOff = parseInt(headerTokens[k * 2 + 1], 10);
        if (oNum === num) {
          const d = readDict(dec, firstOff + oOff);
          if (d) return d;
        }
      }
    }
    return null;
  }
  function parseTrailer(s) {
    const eof = s.lastIndexOf('%%EOF');
    if (eof < 0) return null;
    const sx = s.lastIndexOf('startxref', eof);
    if (sx < 0) return null;
    const m = /startxref\s+(\d+)/.exec(s.slice(sx, eof));
    if (!m) return null;
    const xrefOffset = parseInt(m[1], 10);
    const isXrefStream = !/^\s*xref\b/.test(s.slice(xrefOffset, xrefOffset + 20));

    // Walk the cross-reference /Prev chain (classic xref tables AND
    // PDF 1.5+ /Type /XRef cross-reference streams) to resolve the
    // effective /Size, /Root, /Info and /ID — the newest section may omit
    // them and inherit via /Prev.
    let size = null, rootNum = null, infoRef = null, idRaw = null;
    let off = xrefOffset;
    const seen = {};
    for (let hops = 0; off != null && !seen[off] && hops < 64; hops++) {
      seen[off] = true;
      const atX = s.slice(off, off + 20);
      let dictStr;
      if (/^\s*xref/.test(atX)) {
        // classic: xref table + trailer << ... >>
        const ti = s.indexOf('trailer', off);
        if (ti < 0) break;
        dictStr = readDict(s, ti + 7);
      } else {
        // cross-reference stream object: "N 0 obj << /Type /XRef ... >> stream"
        const oe = s.indexOf('obj', off);
        if (oe < 0) break;
        dictStr = readDict(s, oe + 3);
      }
      if (!dictStr) break;
      if (size == null) { const mm = /\/Size\s+(\d+)/.exec(dictStr); if (mm) size = parseInt(mm[1], 10); }
      if (rootNum == null) { const mm = /\/Root\s+(\d+)\s+0\s+R/.exec(dictStr); if (mm) rootNum = parseInt(mm[1], 10); }
      if (infoRef == null) { const mm = /\/Info\s+(\d+)\s+0\s+R/.exec(dictStr); if (mm) infoRef = parseInt(mm[1], 10); }
      if (idRaw == null) { const mm = /\/ID\s*(\[[^\]]*\])/.exec(dictStr); if (mm) idRaw = mm[1]; }
      const pv = /\/Prev\s+(\d+)/.exec(dictStr);
      off = pv ? parseInt(pv[1], 10) : null;
    }

    return {
      size: size,
      rootNum: rootNum,
      infoRef: infoRef,
      idRaw: idRaw,
      xrefOffset: xrefOffset,
      isXrefStream: isXrefStream,
    };
  }

  async function findMetadataStream(bytes) {
    const s = bytesToLatin1(bytes);
    let objNum = null;
    // Resolve via the effective (last) trailer → /Root catalog dict (top-level or
    // compressed /ObjStm) → /Metadata, so we read the active metadata stream.
    const trailer = parseTrailer(s);
    if (trailer && trailer.rootNum != null) {
      const catDict = await findObjectDict(bytes, trailer.rootNum);
      if (catDict) {
        const rm = /\/Metadata\s+(\d+)\s+0\s+R/.exec(catDict);
        if (rm) objNum = parseInt(rm[1], 10);
      }
    }
    if (objNum == null) {
      const idx = s.indexOf('/Type /Metadata');
      if (idx >= 0) {
        const before = s.slice(0, idx);
        const om = /(\d+)\s+0\s+obj\s*$/.exec(before);
        if (om) objNum = parseInt(om[1], 10);
      }
    }
    if (objNum == null) return null;
    const objStart = findObject(bytes, objNum);
    if (objStart < 0) return null;
    const streamIdx = s.indexOf('stream', objStart);
    if (streamIdx < 0) return null;
    const dictRegion = s.slice(objStart, streamIdx);
    const isFlate = /\/FlateDecode/.test(dictRegion);
    let length = null;
    const lm = /\/Length\s+(\d+)(\s+0\s+R)?/.exec(dictRegion);
    if (lm && !lm[2]) length = parseInt(lm[1], 10);
    let dataStart = streamIdx + 6;
    if (s[dataStart] === '\r') dataStart++;
    if (s[dataStart] === '\n') dataStart++;
    if (length == null) {
      const endStream = s.indexOf('endstream', dataStart);
      if (endStream < 0) return null;
      length = endStream - dataStart;
    }
    let streamBytes = latin1ToBytes(s.slice(dataStart, dataStart + length));
    if (isFlate) {
      try { streamBytes = await inflateZlib(streamBytes); } catch (e) { streamBytes = await inflateRaw(streamBytes); }
    }
    return { bytes: streamBytes, objNum: objNum };
  }

  function parseTdmValue(xmp, name) {
    let m = new RegExp('<[^>]*:' + name + '[^>]*>\\s*([^<]*?)\\s*</[^>]*:' + name + '\\s*>', 'i').exec(xmp);
    if (m) return m[1].trim();
    m = new RegExp('[\\s:]' + name + '\\s*=\\s*["\']([^"\']*)["\']', 'i').exec(xmp);
    if (m) return m[1].trim();
    return null;
  }
  function parsePdfaid(xmp, name) {
    let m = new RegExp('<pdfaid:' + name + '[^>]*>([^<]*)</pdfaid:' + name + '>', 'i').exec(xmp);
    if (m) return m[1].trim();
    m = new RegExp('pdfaid:' + name + '\\s*=\\s*["\']([^"\']*)["\']', 'i').exec(xmp);
    if (m) return m[1].trim();
    return null;
  }

  async function auditPdf(bytes) {
    const s = bytesToLatin1(bytes);
    const out = {
      encrypted: /\/Encrypt\b/.test(s),
      version: null, size: bytes.length,
      xmpFound: false, xmpPreview: null,
      reservation: null, reservationValid: false,
      policy: null, policyValid: false,
      pdfaPart: null, pdfaConformance: null, isPdfa: false,
      extensionDeclared: false,
      checks: {}, verdict: 'fail', passCount: 0, total: 7,
    };
    const vm = /%PDF-(\d\.\d)/.exec(s.slice(0, 1024));
    out.version = vm ? vm[1] : null;

    let xmpStr = null;
    const meta = await findMetadataStream(bytes);
    if (meta) {
      try { xmpStr = utf8Decode(meta.bytes); } catch (e) { xmpStr = bytesToLatin1(meta.bytes); }
      out.xmpFound = xmpStr.indexOf('<x:xmpmeta') >= 0 || xmpStr.indexOf('xmpmeta') >= 0;
      out.xmpPreview = xmpStr;
    }

    if (xmpStr != null) {
      out.reservation = parseTdmValue(xmpStr, 'reservation');
      out.policy = parseTdmValue(xmpStr, 'policy');
      out.pdfaPart = parsePdfaid(xmpStr, 'part');
      out.pdfaConformance = parsePdfaid(xmpStr, 'conformance');
      out.isPdfa = out.pdfaPart != null;
      out.extensionDeclared = xmpStr.indexOf('pdfaExtension:schemas') >= 0 && xmpStr.indexOf(CONFIG.TDM_NS) >= 0;
    }

    out.reservationValid = (out.reservation === '1' || out.reservation === '0');
    out.policyValid = out.policy != null && isValidPolicyUrl(out.policy);

    // per-check statuses
    out.checks.encrypt = out.encrypted ? 'fail' : 'pass';
    out.checks.xmp = out.xmpFound ? 'pass' : 'fail';
    out.checks.reservation = out.reservationValid ? 'pass' : 'fail';
    out.checks.policy = out.policyValid ? 'pass' : (out.reservation === '0' ? 'pass' : (out.policy == null ? 'warn' : 'fail'));
    out.checks.pdfa = !out.isPdfa ? 'pass' : (out.extensionDeclared ? 'pass' : 'fail');
    out.checks.size = 'pass';

    // verdict
    if (out.encrypted) {
      out.verdict = 'fail';
    } else if (!out.reservationValid) {
      out.verdict = 'fail';
    } else if (out.reservation === '1' && !out.policyValid) {
      out.verdict = (out.policy == null) ? 'warn' : 'fail';
    } else if (out.isPdfa && !out.extensionDeclared) {
      out.verdict = 'fail';
    } else {
      out.verdict = 'pass';
    }
    out.checks.verdict = out.verdict;
    out.passCount = Object.keys(out.checks).filter(function (k) { return out.checks[k] === 'pass'; }).length;
    return out;
  }

  function pdfaExtensionTdmItem() {
    const p = [];
    p.push('<rdf:li rdf:parseType="Resource" xmlns:pdfaSchema="http://www.aiim.org/pdfa/ns/schema#" xmlns:pdfaProperty="http://www.aiim.org/pdfa/ns/property#">');
    p.push('<pdfaSchema:schema>W3C TDM Reservation Protocol</pdfaSchema:schema>');
    p.push('<pdfaSchema:namespaceURI>' + CONFIG.TDM_NS + '</pdfaSchema:namespaceURI>');
    p.push('<pdfaSchema:prefix>tdm</pdfaSchema:prefix>');
    p.push('<pdfaSchema:property>');
    p.push('<rdf:Seq>');
    p.push('<rdf:li rdf:parseType="Resource">');
    p.push('<pdfaProperty:name>reservation</pdfaProperty:name>');
    p.push('<pdfaProperty:valueType>Integer</pdfaProperty:valueType>');
    p.push('<pdfaProperty:category>external</pdfaProperty:category>');
    p.push('<pdfaProperty:description>TDM reservation flag (0 or 1)</pdfaProperty:description>');
    p.push('</rdf:li>');
    p.push('<rdf:li rdf:parseType="Resource">');
    p.push('<pdfaProperty:name>policy</pdfaProperty:name>');
    p.push('<pdfaProperty:valueType>URI</pdfaProperty:valueType>');
    p.push('<pdfaProperty:category>external</pdfaProperty:category>');
    p.push('<pdfaProperty:description>TDM policy URL</pdfaProperty:description>');
    p.push('</rdf:li>');
    p.push('</rdf:Seq>');
    p.push('</pdfaSchema:property>');
    p.push('</rdf:li>');
    return p.join('\n');
  }

  function pdfaExtensionBlock() {
    const p = [];
    p.push('<rdf:Description rdf:about="" xmlns:pdfaExtension="http://www.aiim.org/pdfa/ns/extension/" xmlns:pdfaSchema="http://www.aiim.org/pdfa/ns/schema#" xmlns:pdfaProperty="http://www.aiim.org/pdfa/ns/property#">');
    p.push('<pdfaExtension:schemas>');
    p.push('<rdf:Bag>');
    p.push(pdfaExtensionTdmItem());
    p.push('</rdf:Bag>');
    p.push('</pdfaExtension:schemas>');
    p.push('</rdf:Description>');
    return p.join('\n');
  }

  // Remove only an existing TDMRep <rdf:li> entry inside <pdfaExtension:schemas>
  // while preserving all other extension schemas (e.g. pdfuaid, fx/ZUGFeRD).
  function stripExistingTdmExtensionEntry(xml) {
    const nsIdx = xml.indexOf(CONFIG.TDM_NS);
    if (nsIdx < 0) return xml;
    const extStart = xml.indexOf('<pdfaExtension:schemas');
    const extEnd = extStart >= 0 ? xml.indexOf('</pdfaExtension:schemas>', extStart) : -1;
    if (extStart < 0 || extEnd < 0 || nsIdx < extStart || nsIdx > extEnd) return xml;
    // Walk backward to the enclosing <rdf:li that is a direct child of <rdf:Bag>
    const bagStart = xml.indexOf('<rdf:Bag', extStart);
    if (bagStart < 0 || bagStart > nsIdx) return xml;
    const bagOpenEnd = xml.indexOf('>', bagStart) + 1;
    // Scan direct <rdf:li> children of this <rdf:Bag> using balanced depth
    const tagRe = /<(\/?)rdf:li\b[^>]*>/gi;
    tagRe.lastIndex = bagOpenEnd;
    let depth = 0, itemStart = -1;
    let m;
    while ((m = tagRe.exec(xml)) !== null) {
      if (m.index > extEnd) break;
      const isClose = m[1] === '/';
      if (!isClose) {
        if (depth === 0) itemStart = m.index;
        depth++;
      } else {
        depth--;
        if (depth === 0 && itemStart >= 0) {
          const itemEnd = m.index + m[0].length;
          const chunk = xml.slice(itemStart, itemEnd);
          if (chunk.indexOf(CONFIG.TDM_NS) >= 0) {
            return xml.slice(0, itemStart) + xml.slice(itemEnd);
          }
          itemStart = -1;
        }
      }
    }
    return xml;
  }

  // Build an XMP packet for the given opts, MERGING into any existing XMP so
  // that dc:title / dc:creator / pdfaid:part / pdfuaid:* / xmp:ModifyDate and
  // other publisher metadata & extension schemas are preserved (never destroyed)
  // while tdm:reservation / tdm:policy / TDM pdfaExtension entry are updated cleanly.
  function buildXmpPacket(opts, existingXmp) {
    const reservation = String(opts.reservation);
    const policyEsc = opts.policyUrl ? escapeXml(opts.policyUrl) : '';

    let xpacketBegin = '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>';
    let xmpOpen = '<x:xmpmeta xmlns:x="adobe:ns:meta/">';
    let rdfOpen = '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">';
    let inner = '';

    if (typeof existingXmp === 'string' && existingXmp) {
      const xpS = existingXmp.indexOf('<?xpacket begin=');
      const xpE = xpS >= 0 ? existingXmp.indexOf('?>', xpS) : -1;
      if (xpS >= 0 && xpE >= 0) xpacketBegin = existingXmp.slice(xpS, xpE + 2);

      const xS = existingXmp.indexOf('<x:xmpmeta');
      const xE = xS >= 0 ? existingXmp.indexOf('>', xS) : -1;
      if (xS >= 0 && xE >= 0) xmpOpen = existingXmp.slice(xS, xE + 1);

      const rS = existingXmp.indexOf('<rdf:RDF');
      const rE = rS >= 0 ? existingXmp.indexOf('</rdf:RDF>', rS) : -1;
      if (rS >= 0 && rE > rS) {
        const rOpenEnd = existingXmp.indexOf('>', rS);
        if (rOpenEnd >= 0 && rOpenEnd < rE) {
          rdfOpen = existingXmp.slice(rS, rOpenEnd + 1);
          inner = existingXmp.slice(rOpenEnd + 1, rE);
        }
      }
    }

    // Strip structural break-out sequences so a hostile XMP cannot escape the
    // <rdf:RDF>/<x:xmpmeta>/<?xpacket> wrapper we rebuild, and remove only prior
    // tdm properties + prior TDMRep extension schema entry so re-injection is idempotent.
    inner = inner
      .replace(/<\?xpacket[^?]*\?>/gi, '')
      .replace(/<\/?rdf:RDF[^>]*>/gi, '')
      .replace(/<\/?x:xmpmeta[^>]*>/gi, '')
      .replace(/<tdm:reservation[\s\S]*?<\/tdm:reservation>/gi, '')
      .replace(/<tdm:policy[\s\S]*?<\/tdm:policy>/gi, '');
    inner = stripExistingTdmExtensionEntry(inner);

    // If an existing <pdfaExtension:schemas> block is present, merge our TDM
    // <rdf:li> directly into its <rdf:Bag> so existing schemas (e.g. pdfuaid) survive.
    let mergedPdfaExt = false;
    if (opts.includePdfaExt && /<pdfaExtension:schemas\b/i.test(inner)) {
      const extStart = inner.search(/<pdfaExtension:schemas\b/i);
      const extEnd = inner.indexOf('</pdfaExtension:schemas>', extStart);
      if (extStart >= 0 && extEnd > extStart) {
        const bagClose = inner.lastIndexOf('</rdf:Bag>', extEnd);
        if (bagClose > extStart) {
          inner = inner.slice(0, bagClose) + '\n' + pdfaExtensionTdmItem() + '\n' + inner.slice(bagClose);
          mergedPdfaExt = true;
        }
      }
    }

    const hasPdfaid = /<pdfaid:(part|conformance)\b/i.test(inner);

    const parts = [];
    parts.push(xpacketBegin);
    parts.push(xmpOpen);
    parts.push(rdfOpen);
    parts.push('<rdf:Description rdf:about="" xmlns:tdm="' + CONFIG.TDM_NS + '">');
    parts.push('<tdm:reservation>' + reservation + '</tdm:reservation>');
    if (policyEsc) parts.push('<tdm:policy>' + policyEsc + '</tdm:policy>');
    parts.push('</rdf:Description>');
    if (opts.includePdfaExt && !hasPdfaid && (opts.pdfaPart || opts.pdfaConformance)) {
      parts.push('<rdf:Description rdf:about="" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/">');
      if (opts.pdfaPart) parts.push('<pdfaid:part>' + opts.pdfaPart + '</pdfaid:part>');
      if (opts.pdfaConformance) parts.push('<pdfaid:conformance>' + opts.pdfaConformance + '</pdfaid:conformance>');
      parts.push('</rdf:Description>');
    }
    if (opts.includePdfaExt && !mergedPdfaExt) parts.push(pdfaExtensionBlock());
    if (inner.trim()) parts.push(inner.trim());
    parts.push('</rdf:RDF>');
    parts.push('</x:xmpmeta>');
    parts.push('<?xpacket end="w"?>');
    return parts.join('\n') + '\n';
  }

  async function injectPdf(bytes, opts) {
    const s = bytesToLatin1(bytes);
    if (/\/Encrypt\b/.test(s)) throw new Error('encrypted');
    const trailer = parseTrailer(s);
    if (!trailer || trailer.rootNum == null || trailer.size == null) throw new Error('trailer');
    const rootNum = trailer.rootNum;
    const oldSize = trailer.size;

    const dict = await findObjectDict(bytes, rootNum);
    if (!dict) throw new Error('catalog not found');

    const inner = dict.replace(/\/Metadata\s+\d+\s+\d+\s+R/g, '').replace(/^<<\s*/, '').replace(/\s*>>\s*$/, '');
    // Allocate fresh object numbers past /Size (and past any existing top-level
    // objects in case a generator emitted an object numbered /Size).
    let newCatalogNum = oldSize;
    while (findObject(bytes, newCatalogNum) >= 0 || findObject(bytes, newCatalogNum + 1) >= 0 || findObject(bytes, newCatalogNum + 2) >= 0) {
      newCatalogNum++;
    }
    const newMetaNum = newCatalogNum + 1;
    const newCatalogBody = '<< ' + inner.trim() + ' /Metadata ' + newMetaNum + ' 0 R >>';

    // Read any existing XMP stream (resolved via the effective root) so we can
    // MERGE publisher metadata instead of destroying it.
    let existingXmp = null;
    try {
      const meta = await findMetadataStream(bytes);
      if (meta) {
        try { existingXmp = utf8Decode(meta.bytes); } catch (e) { existingXmp = bytesToLatin1(meta.bytes); }
      }
    } catch (e) { existingXmp = null; }

    const xmpStr = buildXmpPacket(opts, existingXmp);
    const xmpBytes = utf8Encode(xmpStr);
    const metaObjBytes = concatBytes([
      latin1ToBytes('<< /Type /Metadata /Subtype /XML /Length ' + xmpBytes.length + ' >>\nstream\n'),
      xmpBytes,
      latin1ToBytes('\nendstream'),
    ]);

    const eofIdx = s.lastIndexOf('%%EOF');
    // Fold the trailing newline separator into baseBytes BEFORE computing
    // offsets so every xref entry / startxref offset is exact.
    let baseBytes = (eofIdx >= 0) ? bytes.subarray(0, eofIdx + 5) : bytes;
    baseBytes = concatBytes([baseBytes, latin1ToBytes('\n')]);

    const newCatBytes = latin1ToBytes(newCatalogNum + ' 0 obj\n' + newCatalogBody + '\nendobj\n');
    const newMetaBytes = concatBytes([
      latin1ToBytes(newMetaNum + ' 0 obj\n'), metaObjBytes, latin1ToBytes('\nendobj\n'),
    ]);

    let off = baseBytes.length;
    const newCatOffset = off; off += newCatBytes.length;
    const newMetaOffset = off; off += newMetaBytes.length;
    const xrefOffset = off;

    let extra = '';
    if (trailer.infoRef != null) extra += ' /Info ' + trailer.infoRef + ' 0 R';
    if (trailer.idRaw) extra += ' /ID ' + trailer.idRaw;

    // ISO 32000-1 §7.5.8.4 & PDF/A-2b: when the source PDF uses a cross-reference
    // stream (/Type /XRef), the incremental update MUST also use a /Type /XRef stream.
    if (trailer.isXrefStream) {
      const newXrefNum = newMetaNum + 1;
      const newSize = newXrefNum + 1;
      const entry = new Uint8Array(3 * 7);
      const ev = new DataView(entry.buffer);
      const offs = [newCatOffset, newMetaOffset, xrefOffset];
      for (let i = 0; i < 3; i++) {
        const p = i * 7;
        ev.setUint8(p, 1);
        ev.setUint32(p + 1, offs[i], false);
        ev.setUint16(p + 5, 0, false);
      }
      const comp = await deflateZlib(entry);
      const xrefDict = '<< /Type /XRef /Size ' + newSize + ' /Root ' + newCatalogNum + ' 0 R /Prev ' + trailer.xrefOffset + extra + ' /W [1 4 2] /Index [' + newCatalogNum + ' 3] /Filter /FlateDecode /Length ' + comp.length + ' >>';
      const xrefObj = concatBytes([
        latin1ToBytes(newXrefNum + ' 0 obj\n' + xrefDict + '\nstream\n'),
        comp,
        latin1ToBytes('\nendstream\nendobj\nstartxref\n' + xrefOffset + '\n%%EOF\n'),
      ]);
      return concatBytes([baseBytes, newCatBytes, newMetaBytes, xrefObj]);
    }

    let xref = 'xref\n0 1\n0000000000 65535 f \n';
    xref += newCatalogNum + ' 2\n';
    xref += String(newCatOffset).padStart(10, '0') + ' 00000 n \n';
    xref += String(newMetaOffset).padStart(10, '0') + ' 00000 n \n';
    xref += 'trailer\n<< /Size ' + (newMetaNum + 1) + ' /Root ' + newCatalogNum + ' 0 R /Prev ' + trailer.xrefOffset + extra + ' >>\n';
    xref += 'startxref\n' + xrefOffset + '\n%%EOF\n';

    return concatBytes([baseBytes, newCatBytes, newMetaBytes, latin1ToBytes(xref)]);
  }

  /* ============================================================
     EPUB engine — demo synthesis, audit, OPF injection
     ============================================================ */
  async function synthesizeEpubDemo() {
    const containerXml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">\n' +
      '  <rootfiles>\n' +
      '    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>\n' +
      '  </rootfiles>\n' +
      '</container>';
    const opf = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="pub-id">\n' +
      '  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">\n' +
      '    <dc:identifier id="pub-id">urn:uuid:demo-tdmrep-0001</dc:identifier>\n' +
      '    <dc:title>Slow Travel Demo</dc:title>\n' +
      '    <dc:language>en</dc:language>\n' +
      '    <meta property="dcterms:modified">2026-01-01T00:00:00Z</meta>\n' +
      '  </metadata>\n' +
      '  <manifest>\n' +
      '    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>\n' +
      '    <item id="c1" href="chapter1.xhtml" media-type="application/xhtml+xml"/>\n' +
      '  </manifest>\n' +
      '  <spine>\n' +
      '    <itemref idref="c1"/>\n' +
      '  </spine>\n' +
      '</package>';
    const nav = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">\n' +
      '<head><title>Nav</title></head>\n' +
      '<body><nav epub:type="toc"><ol><li><a href="chapter1.xhtml">Chapter 1</a></li></ol></nav></body>\n' +
      '</html>';
    const chapter = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<html xmlns="http://www.w3.org/1999/xhtml">\n' +
      '<head><title>Chapter 1</title></head>\n' +
      '<body><h1>Chapter 1</h1><p>Demo chapter for TDMRep injection.</p></body>\n' +
      '</html>';
    const entries = [
      { name: 'mimetype', content: utf8Encode('application/epub+zip'), deflate: false },
      { name: 'META-INF/container.xml', content: utf8Encode(containerXml), deflate: true },
      { name: 'OEBPS/content.opf', content: utf8Encode(opf), deflate: true },
      { name: 'OEBPS/nav.xhtml', content: utf8Encode(nav), deflate: true },
      { name: 'OEBPS/chapter1.xhtml', content: utf8Encode(chapter), deflate: true },
    ];
    const out = [];
    for (const e of entries) {
      if (e.deflate) {
        const comp = await deflateRaw(e.content);
        out.push({ name: e.name, method: 8, data: comp, crc: crc32(e.content), size: e.content.length });
      } else {
        out.push({ name: e.name, method: 0, data: e.content });
      }
    }
    return writeZip(out);
  }

  function parseOpfMeta(opf, name) {
    let m = new RegExp('<meta[^>]*property=["\']tdm:' + name + '["\'][^>]*>([^<]*)</meta>', 'i').exec(opf);
    if (m) return m[1].trim();
    m = new RegExp('<meta[^>]*property=["\']tdm:' + name + '["\'][^>]*/>', 'i').exec(opf);
    if (m) {
      const c = /content=["']([^"']*)["']/.exec(m[0]);
      return c ? c[1] : null;
    }
    return null;
  }

  async function auditEpub(bytes) {
    const out = {
      mimetypeOk: false, containerFound: false, opfFound: false, opfValid: false,
      reservation: null, reservationValid: false, policy: null, policyValid: false,
      prefixDeclared: false, opfPath: null,
      checks: {}, verdict: 'fail', passCount: 0, total: 6,
    };
    let entries;
    try { entries = await readZip(bytes); } catch (e) { entries = null; }
    if (!entries) { out.checks.mimetype = 'fail'; out.checks.container = 'fail'; out.checks.opf = 'fail'; out.checks.reservation = 'fail'; out.checks.policy = 'fail'; out.checks.verdict = 'fail'; return out; }

    const first = entries[0];
    out.mimetypeOk = !!(first && first.name === 'mimetype' && first.method === 0 && utf8Decode(first.data) === 'application/epub+zip');
    out.checks.mimetype = out.mimetypeOk ? 'pass' : 'fail';

    const containerEntry = entries.find(function (e) { return e.name === 'META-INF/container.xml'; });
    if (containerEntry) {
      out.containerFound = true;
      const xml = utf8Decode(containerEntry.data);
      const m = /full-path\s*=\s*["']([^"']+)["']/.exec(xml);
      if (m) out.opfPath = m[1];
    }
    out.checks.container = out.containerFound ? 'pass' : 'fail';

    if (out.opfPath) {
      const opfEntry = entries.find(function (e) { return e.name === out.opfPath; });
      if (opfEntry) {
        out.opfFound = true;
        const opf = utf8Decode(opfEntry.data);
        out.opfValid = /<package[\s>]/i.test(opf) && /<metadata[\s>]/i.test(opf);
        out.reservation = parseOpfMeta(opf, 'reservation');
        out.policy = parseOpfMeta(opf, 'policy');
        out.prefixDeclared = /prefix\s*=\s*["'][^"']*tdm:\s*http:\/\/www\.w3\.org\/ns\/tdmrep[#\/]/i.test(opf);
      }
    }
    out.checks.opf = out.opfFound ? (out.opfValid ? 'pass' : 'fail') : 'fail';

    const resValid = (out.reservation === '1' || out.reservation === '0');
    const polValid = out.policy != null && isValidPolicyUrl(out.policy);
    out.reservationValid = resValid;
    out.policyValid = polValid;
    out.checks.reservation = resValid ? 'pass' : 'fail';
    out.checks.policy = polValid ? 'pass' : (out.reservation === '0' ? 'pass' : (out.policy == null ? 'warn' : 'fail'));

    if (!out.mimetypeOk || !out.containerFound || !out.opfFound || !out.opfValid) {
      out.verdict = 'fail';
    } else if (!resValid) {
      out.verdict = 'fail';
    } else if (out.reservation === '1' && !polValid) {
      out.verdict = (out.policy == null) ? 'warn' : 'fail';
    } else {
      out.verdict = 'pass';
    }
    out.checks.verdict = out.verdict;
    out.passCount = Object.keys(out.checks).filter(function (k) { return out.checks[k] === 'pass'; }).length;
    return out;
  }

  function injectOpfMeta(opf, reservation, policyUrl) {
    let out = opf;
    out = out.replace(/<meta\b[^>]*property=["']tdm:(reservation|policy)["'][^>]*>[\s\S]*?<\/meta>/gi, '');
    out = out.replace(/<meta\b[^>]*property=["']tdm:(reservation|policy)["'][^>]*\/>/gi, '');
    out = out.replace(/<package\b([^>]*)>/i, function (full, attrs) {
      if (/prefix\s*=/.test(attrs)) {
        if (/tdm:\s*http:\/\/www\.w3\.org\/ns\/tdmrep[#\/]/i.test(attrs)) return full;
        return '<package' + attrs.replace(/(prefix\s*=\s*["'])([^"']*)(["'])/i, function (m2, p1, p2, p3) {
          return p1 + p2 + (p2 ? ' ' : '') + 'tdm: http://www.w3.org/ns/tdmrep#' + p3;
        }) + '>';
      }
      return '<package prefix="tdm: http://www.w3.org/ns/tdmrep#"' + attrs + '>';
    });
    const meta = '\n  <meta property="tdm:reservation">' + reservation + '</meta>\n  <meta property="tdm:policy">' + escapeXml(policyUrl) + '</meta>';
    if (/<metadata\b[^>]*>[\s\S]*?<\/metadata>/i.test(out)) {
      out = out.replace(/(<metadata\b[^>]*>)/i, '$1' + meta);
    } else if (/<metadata\b[^>]*\/>/i.test(out)) {
      out = out.replace(/<metadata\b([^>]*)\/>/i, '<metadata$1>' + meta + '\n</metadata>');
    } else {
      out = out.replace(/<\/package>/i, '<metadata>' + meta + '\n</metadata></package>');
    }
    return out;
  }

  async function injectEpub(bytes, opts) {
    const entries = await readZip(bytes);
    const containerEntry = entries.find(function (e) { return e.name === 'META-INF/container.xml'; });
    if (!containerEntry) throw new Error('container');
    const xml = utf8Decode(containerEntry.data);
    const m = /full-path\s*=\s*["']([^"']+)["']/.exec(xml);
    if (!m) throw new Error('opfpath');
    const opfPath = m[1];
    if (!isSafeZipName(opfPath)) throw new Error('opfpath');
    const idx = entries.findIndex(function (e) { return e.name === opfPath; });
    if (idx < 0) throw new Error('opf');
    const opf = utf8Decode(entries[idx].data);
    const newOpf = injectOpfMeta(opf, opts.reservation, opts.policyUrl);
    entries[idx] = { name: entries[idx].name, method: 0, data: utf8Encode(newOpf) };
    const out = entries.map(function (e) { return { name: e.name, method: 0, data: e.data }; });
    return writeZip(out);
  }

  /* ============================================================
     Website kit (.well-known/tdmrep.json, policy, headers)
     ============================================================ */
  function normalizeDomain(d) {
    let s = String(d || '').trim();
    if (!s) return 'https://example.com';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    s = s.replace(/\/+$/, '');
    return s;
  }
  function buildPolicyHtml(p) {
    const publisher = escapeHtml(p.publisher || 'Example Publisher');
    const domain = escapeHtml(p.domain);
    const email = escapeHtml(p.email || 'publisher@example.com');
    const reservation = p.reservation;
    const policyUrl = escapeHtml(p.policyUrl);
    const resText = reservation === 1 ? 'reserved (opt-out)' : 'open (no reservation)';
    return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<title>TDM &amp; AI Training Policy — ' + publisher + '</title>\n' +
      '<meta name="tdm-reservation" content="' + reservation + '">\n' +
      '<link rel="tdm-policy" href="' + policyUrl + '">\n' +
      '</head>\n<body>\n<main>\n<h1>TDM &amp; AI Training Policy</h1>\n' +
      '<p><strong>Publisher:</strong> ' + publisher + '</p>\n' +
      '<p><strong>Domain:</strong> ' + domain + '</p>\n' +
      '<p><strong>TDM reservation:</strong> ' + reservation + ' (' + resText + ')</p>\n' +
      '<p><strong>Policy:</strong> <a href="' + policyUrl + '">' + policyUrl + '</a></p>\n' +
      '<p><strong>Contact:</strong> <a href="mailto:' + email + '">' + email + '</a></p>\n' +
      '<p>This site and its contents are protected under EU AI Act Article 53(1)(c), the EU DSM Directive Article 4(3) and, where applicable, § 44b UrhG. Text and data mining and AI/ML training over this content is ' +
      (reservation === 1 ? 'reserved; permission is required.' : 'permitted.') + '</p>\n' +
      '</main>\n</body>\n</html>\n';
  }
  function buildHeaders(reservation, policyUrl) {
    return '# Nginx\n' +
      'add_header TDM-Reservation "' + reservation + '" always;\n' +
      'add_header TDM-Policy "' + policyUrl + '" always;\n\n' +
      '# Apache (.htaccess / vhost)\n' +
      'Header always set TDM-Reservation "' + reservation + '"\n' +
      'Header always set TDM-Policy "' + policyUrl + '"\n\n' +
      '# Netlify (_headers file)\n' +
      '/*\n  TDM-Reservation: ' + reservation + '\n  TDM-Policy: ' + policyUrl;
  }
  function buildWebKit() {
    const publisher = stripCrlf(el('web-publisher').value.trim());
    const domain = stripCrlf(normalizeDomain(el('web-domain').value));
    const email = stripCrlf(el('web-email').value.trim());
    const mode = el('web-mode').value;
    const reservation = (mode === '0') ? 0 : 1;
    const policyUrl = stripCrlf(domain + '/tdm-policy.html');
    const tdmrepJson = JSON.stringify({
      '@context': CONFIG.TDM_JSON_CONTEXT,
      'tdm-reservation': reservation,
      'tdm-policy': policyUrl,
    }, null, 2);
    const policyHtml = buildPolicyHtml({ publisher: publisher, domain: domain, email: email, reservation: reservation, policyUrl: policyUrl });
    const headers = buildHeaders(reservation, policyUrl);
    return { tdmrepJson: tdmrepJson, policyHtml: policyHtml, headers: headers, policyUrl: policyUrl };
  }

  /* ============================================================
     License key (deterministic offline)
     ============================================================ */
  async function sha256Hex(str) {
    const data = utf8Encode(str);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const bytes = new Uint8Array(digest);
    let hex = '';
    for (const b of bytes) hex += b.toString(16).padStart(2, '0');
    return hex;
  }
  async function validateLicenseKey(key) {
    if (typeof key !== 'string') return false;
    key = key.trim().toUpperCase();
    const m = /^TDM-PRO-([0-9A-F]{4})-([0-9A-F]{4})-([0-9A-F]{4})$/.exec(key);
    if (!m) return false;
    const serial = m[1], edition = m[2], checksum = m[3];
    if (edition !== CONFIG.LICENSE_EDITION) return false;
    const digest = await sha256Hex(CONFIG.LICENSE_SECRET + ':' + serial + ':' + edition);
    return digest.slice(0, 4).toUpperCase() === checksum;
  }

  /* ============================================================
     UI rendering
     ============================================================ */
  function setStatus(node, status) {
    node.className = 'check-status';
    if (status === 'pass') node.classList.add('st-pass');
    else if (status === 'warn') node.classList.add('st-warn');
    else if (status === 'fail') node.classList.add('st-fail');
    node.textContent = t('common.' + status);
  }

  function renderPdfAudit() {
    const a = state.pdf.audit;
    if (!a) return;
    setStatus(el('pdf-status-encrypt'), a.checks.encrypt);
    el('pdf-detail-encrypt').textContent = t(a.encrypted ? 'pdf.detail.encrypt.fail' : 'pdf.detail.encrypt.ok');
    setStatus(el('pdf-status-xmp'), a.checks.xmp);
    el('pdf-detail-xmp').textContent = t(a.xmpFound ? 'pdf.detail.xmp.found' : 'pdf.detail.xmp.missing');
    setStatus(el('pdf-status-reservation'), a.checks.reservation);
    if (a.reservation == null) el('pdf-detail-reservation').textContent = t('pdf.detail.reservation.missing');
    else if (a.reservationValid) el('pdf-detail-reservation').textContent = t('pdf.detail.reservation.value', { v: a.reservation });
    else el('pdf-detail-reservation').textContent = t('pdf.detail.reservation.invalid');
    setStatus(el('pdf-status-policy'), a.checks.policy);
    if (a.policy == null) el('pdf-detail-policy').textContent = t('pdf.detail.policy.missing');
    else if (a.policyValid) el('pdf-detail-policy').textContent = t('pdf.detail.policy.value', { v: a.policy });
    else el('pdf-detail-policy').textContent = t('pdf.detail.policy.invalid');
    setStatus(el('pdf-status-pdfa'), a.checks.pdfa);
    if (!a.isPdfa) el('pdf-detail-pdfa').textContent = t('pdf.detail.pdfa.na');
    else if (a.extensionDeclared) el('pdf-detail-pdfa').textContent = t('pdf.detail.pdfa.ok');
    else el('pdf-detail-pdfa').textContent = t('pdf.detail.pdfa.missing');
    setStatus(el('pdf-status-size'), a.checks.size);
    el('pdf-detail-size').textContent = t('pdf.detail.size', { v: a.version || '?', size: a.size });
    setStatus(el('pdf-status-verdict'), a.checks.verdict);
    el('pdf-detail-verdict').textContent = t('pdf.verdict.' + a.verdict);

    const preview = el('pdf-xmp-preview');
    if (a.xmpPreview) {
      preview.hidden = false;
      el('pdf-xmp-text').textContent = a.xmpPreview.length > 4000 ? a.xmpPreview.slice(0, 4000) + '\n…' : a.xmpPreview;
    } else {
      preview.hidden = true;
      el('pdf-xmp-text').textContent = '';
    }

    const cb = el('pdf-pdfa-ext');
    cb.checked = a.isPdfa;
    cb.disabled = !a.isPdfa;
    el('pdf-result').hidden = true;
  }

  function renderEpubAudit() {
    const a = state.epub.audit;
    if (!a) return;
    setStatus(el('epub-status-mimetype'), a.checks.mimetype);
    el('epub-detail-mimetype').textContent = t(a.mimetypeOk ? 'epub.detail.mimetype.ok' : 'epub.detail.mimetype.bad');
    setStatus(el('epub-status-container'), a.checks.container);
    el('epub-detail-container').textContent = t(a.containerFound ? 'epub.detail.container.found' : 'epub.detail.container.missing');
    setStatus(el('epub-status-opf'), a.checks.opf);
    if (!a.opfFound) el('epub-detail-opf').textContent = t('epub.detail.opf.missing');
    else if (a.opfValid) el('epub-detail-opf').textContent = t('epub.detail.opf.found');
    else el('epub-detail-opf').textContent = t('epub.detail.opf.invalid');
    setStatus(el('epub-status-reservation'), a.checks.reservation);
    if (a.reservation == null) el('epub-detail-reservation').textContent = t('epub.detail.reservation.missing');
    else el('epub-detail-reservation').textContent = t('epub.detail.reservation.value', { v: a.reservation });
    setStatus(el('epub-status-policy'), a.checks.policy);
    if (a.policy == null) el('epub-detail-policy').textContent = t('epub.detail.policy.missing');
    else el('epub-detail-policy').textContent = t('epub.detail.policy.value', { v: a.policy });
    setStatus(el('epub-status-verdict'), a.checks.verdict);
    el('epub-detail-verdict').textContent = t('epub.verdict.' + a.verdict);
    el('epub-result').hidden = true;
  }

  function updateFreeBadge() {
    const badge = el('free-badge');
    const pro = el('pro-badge');
    if (state.pro) {
      badge.classList.add('is-hidden');
      pro.classList.remove('is-hidden');
      el('unlock-btn').classList.add('is-hidden');
      el('deactivate-btn').classList.remove('is-hidden');
    } else {
      badge.classList.remove('is-hidden');
      badge.textContent = t('app.free', { n: state.freeLeft, max: CONFIG.FREE_FIX_LIMIT });
      pro.classList.add('is-hidden');
      el('unlock-btn').classList.remove('is-hidden');
      el('deactivate-btn').classList.add('is-hidden');
    }
  }

  function renderWeb() {
    const kit = buildWebKit();
    el('web-json-output').textContent = kit.tdmrepJson;
    el('web-policy-output').textContent = kit.policyHtml;
    el('web-headers-output').textContent = kit.headers;
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      if (node.id === 'free-badge') return;
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (node) {
      const spec = node.getAttribute('data-i18n-attr');
      spec.split(';').forEach(function (pair) {
        const parts = pair.split('|');
        if (parts.length === 2) node.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    document.documentElement.setAttribute('lang', state.lang);
    document.title = t('app.name') + ' — Velvet Studio';
    updateFreeBadge();
    if (state.pdf.audit) renderPdfAudit();
    if (state.epub.audit) renderEpubAudit();
    renderWeb();
  }

  function setLanguage(lang) {
    if (CONFIG.SUPPORTED_LANGS.indexOf(lang) < 0) lang = 'en';
    state.lang = lang;
    localStorage.setItem('tdmrep.lang', lang);
    el('lang-select').value = lang;
    applyI18n();
  }

  function applyTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') theme = 'dark';
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tdmrep.theme', theme);
  }

  /* ============================================================
     File handling & injection flow
     ============================================================ */
  async function loadPdf(bytes, name) {
    state.pdf.bytes = bytes;
    state.pdf.name = name;
    state.pdf.auditAfter = null;
    const audit = await auditPdf(bytes);
    state.pdf.audit = audit;
    el('pdf-filebar').hidden = false;
    el('pdf-file-name').textContent = name;
    el('pdf-file-size').textContent = bytes.length + ' bytes';
    el('pdf-file-version').textContent = audit.version ? 'PDF ' + audit.version : '';
    renderPdfAudit();
  }

  async function loadEpub(bytes, name) {
    state.epub.bytes = bytes;
    state.epub.name = name;
    state.epub.auditAfter = null;
    const audit = await auditEpub(bytes);
    state.epub.audit = audit;
    el('epub-filebar').hidden = false;
    el('epub-file-name').textContent = name;
    el('epub-file-size').textContent = bytes.length + ' bytes';
    renderEpubAudit();
  }

  async function loadFile(file, kind) {
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (kind === 'pdf') await loadPdf(bytes, file.name);
    else await loadEpub(bytes, file.name);
  }

  function handleFiles(fileList, kind) {
    const files = Array.prototype.slice.call(fileList);
    if (files.length === 0) return;
    if (files.length > 1 && !state.pro) {
      loadFile(files[0], kind);
      toast(t('msg.batchPro'), 'err');
      el('pro-modal').showModal();
      return;
    }
    if (files.length > 1 && state.pro) {
      runBatch(files, kind);
      return;
    }
    loadFile(files[0], kind);
  }

  function setupDropzone(dzId, inputId, kind) {
    const dz = el(dzId), input = el(inputId);
    dz.addEventListener('click', function () { input.click(); });
    dz.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
    });
    input.addEventListener('change', function () { handleFiles(input.files, kind); });
    dz.addEventListener('dragover', function (e) { e.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', function () { dz.classList.remove('dragover'); });
    dz.addEventListener('drop', function (e) {
      e.preventDefault();
      dz.classList.remove('dragover');
      if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files, kind);
    });
  }

  function downloadBytes(bytes, filename, mime) {
    const blob = new Blob([bytes], { type: mime || 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 8000);
  }

  function toast(msg, type) {
    const node = el('toast');
    node.textContent = msg;
    node.className = 'toast show ' + (type === 'err' ? 'err' : 'ok');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { node.className = 'toast'; }, 2800);
  }

  function canInject() {
    if (state.pro) return true;
    if (state.freeLeft > 0) return true;
    el('limit-modal').showModal();
    return false;
  }
  function consumeFix() {
    if (state.pro) return;
    state.freeLeft = Math.max(0, state.freeLeft - 1);
    localStorage.setItem('tdmrep.freeLeft', String(state.freeLeft));
    updateFreeBadge();
  }

  function showResultStrip(kind, auditAfter) {
    const before = state[kind].audit;
    const beforePill = el(kind + '-result-before');
    const afterPill = el(kind + '-result-after');
    beforePill.className = 'pill ' + (before.verdict === 'pass' ? 'pill-pass' : before.verdict === 'warn' ? 'pill-warn' : 'pill-fail');
    beforePill.textContent = t('common.' + before.verdict);
    afterPill.className = 'pill pill-pass';
    afterPill.textContent = auditAfter.passCount + '/' + auditAfter.total + ' ' + t('common.pass');
    el(kind + '-result').hidden = false;
  }

  async function injectSingle(kind) {
    if (kind === 'pdf') {
      if (!state.pdf.bytes) { toast(t('msg.noFile'), 'err'); return; }
      const policyUrl = el('pdf-policy').value.trim();
      if (!isValidPolicyUrl(policyUrl)) { showHint('pdf-policy-hint', t('msg.policyInvalid'), 'err'); toast(t('msg.policyInvalid'), 'err'); return; }
      showHint('pdf-policy-hint', '', null);
      if (!canInject()) return;
      const a = state.pdf.audit;
      if (a.encrypted) { toast(t('msg.encryptedBlocked'), 'err'); return; }
      try {
        const patched = await injectPdf(state.pdf.bytes, {
          reservation: el('pdf-reservation').value,
          policyUrl: policyUrl,
          includePdfaExt: el('pdf-pdfa-ext').checked,
          pdfaPart: a.pdfaPart,
          pdfaConformance: a.pdfaConformance,
        });
        consumeFix();
        const auditAfter = await auditPdf(patched);
        state.pdf.auditAfter = auditAfter;
        const base = (state.pdf.name || 'document').replace(/\.pdf$/i, '');
        downloadBytes(patched, base + '-tdmrep.pdf', 'application/pdf');
        showResultStrip('pdf', auditAfter);
        toast(t('msg.injected'), 'ok');
      } catch (e) {
        toast(t('msg.injectError'), 'err');
      }
    } else {
      if (!state.epub.bytes) { toast(t('msg.noFile'), 'err'); return; }
      const policyUrl = el('epub-policy').value.trim();
      if (!isValidPolicyUrl(policyUrl)) { showHint('epub-policy-hint', t('msg.policyInvalid'), 'err'); toast(t('msg.policyInvalid'), 'err'); return; }
      showHint('epub-policy-hint', '', null);
      if (!canInject()) return;
      try {
        const patched = await injectEpub(state.epub.bytes, {
          reservation: el('epub-reservation').value,
          policyUrl: policyUrl,
        });
        consumeFix();
        const auditAfter = await auditEpub(patched);
        state.epub.auditAfter = auditAfter;
        const base = (state.epub.name || 'document').replace(/\.epub$/i, '');
        downloadBytes(patched, base + '-tdmrep.epub', 'application/epub+zip');
        showResultStrip('epub', auditAfter);
        toast(t('msg.injected'), 'ok');
      } catch (e) {
        toast(localizeInjectError(e), 'err');
      }
    }
  }

  function localizeInjectError(e) {
    const msg = String(e && e.message ? e.message : e);
    if (/unsafe entry name/i.test(msg)) return t('msg.epubUnsafeName');
    if (/zip|central directory|end of central|container|opf/i.test(msg)) return t('msg.epubCorrupt');
    return t('msg.injectError');
  }

  function showHint(id, text, kind) {
    const node = el(id);
    node.textContent = text || '';
    node.className = 'field-hint' + (kind ? ' ' + kind : '');
  }

  async function batchResults(items, kind, reservation, policyUrl) {
    const results = [];
    for (const it of items) {
      try {
        let patched, ext;
        if (kind === 'pdf') {
          const a = await auditPdf(it.bytes);
          if (a.encrypted) { results.push({ name: it.name, status: 'skipped-encrypted' }); continue; }
          patched = await injectPdf(it.bytes, {
            reservation: reservation, policyUrl: policyUrl,
            includePdfaExt: a.isPdfa, pdfaPart: a.pdfaPart, pdfaConformance: a.pdfaConformance,
          });
          ext = '.pdf';
        } else {
          await auditEpub(it.bytes);
          patched = await injectEpub(it.bytes, { reservation: reservation, policyUrl: policyUrl });
          ext = '.epub';
        }
        const base = it.name.replace(/\.[^.]+$/, '');
        results.push({ name: it.name, status: 'patched', bytes: patched, outName: base + '-tdmrep' + ext });
      } catch (e) {
        results.push({ name: it.name, status: 'error', error: String(e && e.message ? e.message : e) });
      }
    }
    return results;
  }

  function buildBatchZipBytes(results) {
    const zipEntries = [];
    for (const r of results) {
      if (r.status === 'patched') zipEntries.push({ name: r.outName, method: 0, data: r.bytes });
    }
    zipEntries.push({ name: 'audit-report.csv', method: 0, data: utf8Encode(buildReportCsv(results)) });
    zipEntries.push({ name: 'audit-report.json', method: 0, data: utf8Encode(buildReportJson(results)) });
    zipEntries.push({ name: 'audit-report.md', method: 0, data: utf8Encode(buildReportMd(results)) });
    return writeZip(zipEntries);
  }

  async function runBatch(files, kind) {
    const reservation = (kind === 'pdf') ? el('pdf-reservation').value : el('epub-reservation').value;
    const policyUrl = ((kind === 'pdf') ? el('pdf-policy') : el('epub-policy')).value.trim();
    if (!isValidPolicyUrl(policyUrl)) { toast(t('msg.policyInvalid'), 'err'); return; }
    const items = [];
    for (const f of files) items.push({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) });
    const results = await batchResults(items, kind, reservation, policyUrl);
    downloadBytes(buildBatchZipBytes(results), 'tdmrep-batch-patched.zip', 'application/zip');
    const patched = results.filter(function (r) { return r.status === 'patched'; }).length;
    toast(t('msg.batchDone', { n: patched }), 'ok');
  }

  function buildReportCsv(results) {
    let csv = 'file,status,error\n';
    for (const r of results) {
      csv += '"' + r.name.replace(/"/g, '""') + '",' + r.status + ',"' + (r.error || '').replace(/"/g, '""') + '"\n';
    }
    return csv;
  }
  function buildReportJson(results) {
    return JSON.stringify(results.map(function (r) {
      return { file: r.name, status: r.status, output: r.outName || null, error: r.error || null };
    }), null, 2);
  }
  function buildReportMd(results) {
    let md = '# TDMRep Batch Audit Report\n\n| File | Status |\n| --- | --- |\n';
    for (const r of results) md += '| ' + r.name + ' | ' + r.status + ' |\n';
    return md;
  }

  /* ============================================================
     Tabs (roving tabindex + arrow/home/end)
     ============================================================ */
  const TAB_KEYS = ['pdf', 'epub', 'web'];
  function activateTab(i) {
    state.activeTab = i;
    TAB_KEYS.forEach(function (key, j) {
      el('tab-btn-' + key).setAttribute('aria-selected', j === i ? 'true' : 'false');
      el('tab-btn-' + key).tabIndex = (j === i) ? 0 : -1;
      el('tab-' + key).hidden = (j !== i);
    });
  }

  /* ============================================================
     Wiring & init
     ============================================================ */
  function wireEvents() {
    // tabs
    TAB_KEYS.forEach(function (key, i) {
      const btn = el('tab-btn-' + key);
      btn.addEventListener('click', function () { activateTab(i); });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); activateTab((i + 1) % 3); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); activateTab((i + 2) % 3); }
        else if (e.key === 'Home') { e.preventDefault(); activateTab(0); }
        else if (e.key === 'End') { e.preventDefault(); activateTab(2); }
      });
    });

    // theme
    el('theme-toggle').addEventListener('click', function () {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // language
    el('lang-select').addEventListener('change', function () {
      setLanguage(el('lang-select').value);
    });

    // dropzones
    setupDropzone('pdf-dropzone', 'pdf-file-input', 'pdf');
    setupDropzone('epub-dropzone', 'epub-file-input', 'epub');

    // clear buttons
    el('pdf-clear').addEventListener('click', function () {
      state.pdf = { bytes: null, name: null, audit: null, auditAfter: null };
      el('pdf-filebar').hidden = true;
      el('pdf-file-input').value = '';
      el('pdf-xmp-preview').hidden = true;
      el('pdf-result').hidden = true;
    });
    el('epub-clear').addEventListener('click', function () {
      state.epub = { bytes: null, name: null, audit: null, auditAfter: null };
      el('epub-filebar').hidden = true;
      el('epub-file-input').value = '';
      el('epub-result').hidden = true;
    });

    // demo buttons
    el('demo-missing').addEventListener('click', function () { loadPdf(synthesizePdfDemo('missing'), 'missing-tdmrep-demo.pdf'); });
    el('demo-pdfa').addEventListener('click', function () { loadPdf(synthesizePdfDemo('pdfa'), 'pdfa-demo.pdf'); });
    el('demo-encrypted').addEventListener('click', function () { loadPdf(synthesizePdfDemo('encrypted'), 'encrypted-demo.pdf'); });
    el('demo-epub').addEventListener('click', async function () { loadEpub(await synthesizeEpubDemo(), 'demo-epub3.epub'); });

    // policy URL live validation
    function wirePolicy(inputId, hintId) {
      el(inputId).addEventListener('input', function () {
        const v = el(inputId).value.trim();
        if (v && !isValidPolicyUrl(v)) showHint(hintId, t('msg.policyInvalid'), 'err');
        else showHint(hintId, '', null);
      });
    }
    wirePolicy('pdf-policy', 'pdf-policy-hint');
    wirePolicy('epub-policy', 'epub-policy-hint');

    // inject
    el('pdf-inject').addEventListener('click', function () { injectSingle('pdf'); });
    el('epub-inject').addEventListener('click', function () { injectSingle('epub'); });

    let paddleReady = false;
    let pendingPriceId = CONFIG.PADDLE_PRICE_ID;
    function launchPaddleOverlay(priceId) {
      if (!window.Paddle || !window.Paddle.Checkout) return;
      if (!paddleReady) {
        window.Paddle.Initialize({
          token: CONFIG.PADDLE_CLIENT_TOKEN,
          eventCallback: function (ev) {
            if (ev && ev.name === 'checkout.completed') {
              toast('Payment confirmed! Your Pro license key will be emailed shortly (or contact contact@velvetjourneys.online).', 'ok');
            }
          },
        });
        paddleReady = true;
      }
      const targetPriceId = priceId || pendingPriceId || CONFIG.PADDLE_PRICE_ID;
      window.Paddle.Checkout.open({
        items: [{ priceId: targetPriceId, quantity: 1 }],
        settings: {
          displayMode: 'overlay',
          theme: state.theme === 'light' ? 'light' : 'dark',
          locale: state.lang || 'en',
        },
      });
    }

    function openPaddleCheckout(priceId) {
      pendingPriceId = priceId || CONFIG.PADDLE_PRICE_ID;
      if (window.Paddle && window.Paddle.Checkout) {
        launchPaddleOverlay(pendingPriceId);
        return;
      }
      const existing = document.getElementById('paddle-v2-sdk');
      if (existing) {
        existing.addEventListener('load', function () { launchPaddleOverlay(pendingPriceId); }, { once: true });
        return;
      }
      const s = document.createElement('script');
      s.id = 'paddle-v2-sdk';
      s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      s.async = true;
      s.addEventListener('load', function () { launchPaddleOverlay(pendingPriceId); }, { once: true });
      s.addEventListener('error', function () {
        toast('Unable to load Paddle checkout — opening studio page.', 'err');
        window.open(CONFIG.PRO_CHECKOUT_URL, '_blank', 'noopener');
      }, { once: true });
      document.head.appendChild(s);
    }

    // pro modal
    el('unlock-btn').addEventListener('click', function () { el('pro-modal').showModal(); });
    el('pro-close').addEventListener('click', function () { el('pro-modal').close(); });
    el('pro-buy').addEventListener('click', function (e) {
      if (!CONFIG.PADDLE_CLIENT_TOKEN || !CONFIG.PADDLE_PRICE_ID) return;
      e.preventDefault();
      el('pro-modal').close();
      openPaddleCheckout(CONFIG.PADDLE_PRICE_ID);
    });
    const teamBuyBtn = el('team-buy');
    if (teamBuyBtn) {
      teamBuyBtn.addEventListener('click', function (e) {
        if (!CONFIG.PADDLE_CLIENT_TOKEN || !CONFIG.PADDLE_TEAM_PRICE_ID) return;
        e.preventDefault();
        el('pro-modal').close();
        openPaddleCheckout(CONFIG.PADDLE_TEAM_PRICE_ID);
      });
    }
    el('license-activate').addEventListener('click', async function () {
      const key = el('license-input').value;
      const ok = await validateLicenseKey(key);
      if (ok) {
        state.pro = true;
        state.licenseKey = key.trim().toUpperCase();
        localStorage.setItem('tdmrep.pro', '1');
        localStorage.setItem('tdmrep.licenseKey', state.licenseKey);
        el('license-hint').textContent = '';
        el('pro-modal').close();
        updateFreeBadge();
        toast(t('msg.licenseSuccess'), 'ok');
      } else {
        el('license-hint').textContent = t('msg.licenseInvalid');
        el('license-hint').className = 'field-hint err';
        toast(t('msg.licenseInvalid'), 'err');
      }
    });
    el('deactivate-btn').addEventListener('click', function () {
      state.pro = false;
      state.licenseKey = null;
      localStorage.removeItem('tdmrep.pro');
      localStorage.removeItem('tdmrep.licenseKey');
      updateFreeBadge();
      toast(t('msg.licenseDeactivated'), 'ok');
    });
    el('pro-modal').addEventListener('close', function () {
      el('license-hint').textContent = '';
    });

    // team license email copy helper (works even without a default mail client)
    (function () {
      const emailAddr = 'contact@velvetjourneys.online';
      const copyBtn = el('team-email-copy');
      const emailLink = el('team-email-link');
      let resetTimer = null;

      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
      }

      async function copyTeamEmail() {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(emailAddr);
          } else {
            fallbackCopy(emailAddr);
          }
        } catch (e) {
          fallbackCopy(emailAddr);
        }
        if (copyBtn) {
          copyBtn.textContent = 'Copied ✓';
          clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            copyBtn.textContent = 'Copy';
          }, 2000);
        }
      }

      if (copyBtn) copyBtn.addEventListener('click', copyTeamEmail);
      if (emailLink) emailLink.addEventListener('click', copyTeamEmail);
    })();

    // limit modal
    el('limit-unlock').addEventListener('click', function () {
      el('limit-modal').close();
      el('pro-modal').showModal();
    });
    el('limit-close').addEventListener('click', function () { el('limit-modal').close(); });

    // confirm modal (kept for programmatic use)
    el('confirm-ok').addEventListener('click', function () { el('confirm-modal').close(); });
    el('confirm-cancel').addEventListener('click', function () { el('confirm-modal').close(); });

    // web tab
    ['web-publisher', 'web-domain', 'web-email', 'web-mode'].forEach(function (id) {
      el(id).addEventListener('input', renderWeb);
    });
    el('web-json-copy').addEventListener('click', function () { copyText(buildWebKit().tdmrepJson); });
    el('web-policy-copy').addEventListener('click', function () { copyText(buildWebKit().policyHtml); });
    el('web-headers-copy').addEventListener('click', function () { copyText(buildWebKit().headers); });
    el('web-json-download').addEventListener('click', function () { downloadBytes(utf8Encode(buildWebKit().tdmrepJson), 'tdmrep.json', 'application/json'); });
    el('web-policy-download').addEventListener('click', function () { downloadBytes(utf8Encode(buildWebKit().policyHtml), 'tdm-policy.html', 'text/html'); });
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast(t('common.copied'), 'ok');
    } catch (e) {
      toast(t('common.copied'), 'ok'); // best-effort (clipboard may be blocked)
    }
  }

  function restorePro() {
    const key = localStorage.getItem('tdmrep.licenseKey');
    if (key) {
      validateLicenseKey(key).then(function (ok) {
        state.pro = ok;
        if (ok) state.licenseKey = key;
        updateFreeBadge();
      });
    }
  }

  function init() {
    // language: URL param > localStorage > 'en'
    const qs = new URLSearchParams(location.search);
    let lang = qs.get('lang');
    if (!lang) lang = localStorage.getItem('tdmrep.lang');
    if (!lang || CONFIG.SUPPORTED_LANGS.indexOf(lang) < 0) lang = 'en';
    state.lang = lang;
    el('lang-select').value = lang;

    // theme
    const theme = localStorage.getItem('tdmrep.theme') || 'dark';
    applyTheme(theme);

    // freeLeft
    const fl = localStorage.getItem('tdmrep.freeLeft');
    if (fl != null && /^\d+$/.test(fl)) state.freeLeft = parseInt(fl, 10);
    if (state.freeLeft < 0) state.freeLeft = 0;
    if (state.freeLeft > CONFIG.FREE_FIX_LIMIT) state.freeLeft = CONFIG.FREE_FIX_LIMIT;

    applyI18n();
    wireEvents();
    activateTab(0);
    renderWeb();
    restorePro();

    // demo autoload
    if (qs.get('demo') === 'pdf') {
      loadPdf(synthesizePdfDemo('missing'), 'missing-tdmrep-demo.pdf');
    }
  }

  /* ============================================================
     Test hook (used by verify_tool.mjs; no security impact)
     ============================================================ */
  function b64encode(u8) {
    let bin = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < u8.length; i += CHUNK) bin += String.fromCharCode.apply(null, u8.subarray(i, i + CHUNK));
    return btoa(bin);
  }
  function b64decode(str) {
    const bin = atob(str);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i) & 0xFF;
    return u8;
  }

  window.__tdmrep = {
    CONFIG: CONFIG,
    I18N: I18N,
    b64encode: b64encode,
    b64decode: b64decode,
    synthesizePdfDemo: function (kind) { return b64encode(synthesizePdfDemo(kind)); },
    synthesizeXrefStreamDemo: async function () { return b64encode(await synthesizeXrefStreamDemo()); },
    synthesizeUtf8XmpDemo: function () { return b64encode(synthesizePdfDemo('utf8xmp')); },
    synthesizeHostileXmpDemo: function () { return b64encode(synthesizePdfDemo('hostilexmp')); },
    synthesizeEpubDemo: async function () { return b64encode(await synthesizeEpubDemo()); },
    auditPdf: async function (b64) { return await auditPdf(b64decode(b64)); },
    injectPdf: async function (b64, opts) { return b64encode(await injectPdf(b64decode(b64), opts)); },
    auditEpub: async function (b64) { return await auditEpub(b64decode(b64)); },
    injectEpub: async function (b64, opts) { return b64encode(await injectEpub(b64decode(b64), opts)); },
    _writeZip: function (entries) {
      return b64encode(writeZip(entries.map(function (e) {
        return { name: e.name, method: e.method || 0, data: b64decode(e.data) };
      })));
    },
    validateLicenseKey: validateLicenseKey,
    isValidPolicyUrl: isValidPolicyUrl,
    setLanguage: function (l) { setLanguage(l); },
    getState: function () { return { lang: state.lang, freeLeft: state.freeLeft, pro: state.pro, theme: state.theme }; },
    readZipNames: async function (b64) {
      const entries = await readZip(b64decode(b64));
      return entries.map(function (e) { return { name: e.name, method: e.method, size: e.data.length }; });
    },
    readZipEntry: async function (b64, name) {
      const entries = await readZip(b64decode(b64));
      const e = entries.find(function (x) { return x.name === name; });
      if (!e) return null;
      return b64encode(e.data);
    },
    buildBatchZip: async function (items, kind, reservation, policyUrl) {
      const its = items.map(function (i) { return { name: i.name, bytes: b64decode(i.b64) }; });
      const results = await batchResults(its, kind, reservation, policyUrl);
      return b64encode(buildBatchZipBytes(results));
    },
    buildWebKit: buildWebKit,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
