/* ============================================================
   CONFIG VETRINA - MODIFICA SOLO QUESTO FILE
   ------------------------------------------------------------
   - Nuova demo: cambia url, e in access cambia value (PIN/password)
   - Video: metti il file .mp4 nella stessa cartella e scrivi
     video: "nomefile.mp4",   (vuoto "" = nessun pulsante video)
     Puoi anche mettere un link completo https://...
   - Nascondere un'app: aggiungi  nascosta: true,
   - Testi: title, desc, features, facts, version, cta
   Non cancellare virgole e virgolette.
   ============================================================ */
window.VETRINA_CONFIG = (() => {
const SUPPORT_EMAIL = "miklacaffe@gmail.com";
const WHATSAPP_NUMBER = "393479053477";
const SITE_URL = "https://caffemuseo.github.io/vetrina/";

const APPS = [
  {
    type: "pwa",
    accent: "#F59E0B", badge: "Più usata in sala",
    title: "Gestione Ordini Cucina & Comande Camerieri",
    version: "v2.3",
    desc: "Il cameriere prende la comanda al tavolo dallo smartphone e la cucina la vede subito sul monitor in tempo reale.",
    features: [
      "Comande al tavolo con varianti, aggiunte e note",
      "Invio istantaneo a bar e monitor cucina",
      "Avanzamento della preparazione in tempo reale"
    ],
    facts: { "Per": "Sala, bar e cucina", "Demo": "Link valido 15 giorni" },
    url: "https://caffemuseo.github.io/ordinidemo/?demo=7ed70f2ee6b94cb2",
    cta: "Apri la demo",
    video: "videordini.mp4",
    keywords: "ordini camerieri cucina comande sala tavoli bar videordini smartphone",
    icon: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>'
  },
  {
    type: "pwa",
    accent: "#38BDF8", badge: "Demo attiva",
    title: "Ordini con QR per Bar e Ristoranti",
    version: "Demo",
    desc: "Menu digitale e ordini al tavolo con codice QR per bar e ristoranti, con accesso dedicato a cucina, bar, camerieri e gestore.",
    features: [
      "Ordini che partono dal QR code del tavolo",
      "PIN unico per lo staff: cucina, bar e camerieri",
      "Area riservata al gestore con password"
    ],
    facts: { "Demo": "bardemo5", "Durata": "12 giorni", "Limite": "Massimo 6 tavoli" },
    access: [
      { label: "PIN staff", note: "cucina, bar, camerieri", value: "128252" },
      { label: "Password gestore", note: "", value: "wfgrd2kx" }
    ],
    accessTitle: "Dati per provare la demo (stesso link per staff e gestore)",
    url: "https://caffemuseo.github.io/ordiniqr-demo/?demo=bardemo5",
    cta: "Apri la demo",
    video: "videoqr.mp4",
    keywords: "ordini qr tavolo codice qr videoqr cucina bar camerieri gestore menu digitale",
    icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M20 20h1v1"/>'
  },
  {
    type: "pwa",
    accent: "#34D399", badge: "HACCP",
    title: "Carico Scarico DDT e Fatture — Tracciabilità HACCP",
    version: "Demo",
    desc: "Acquisisci DDT e fatture dei fornitori, gestisci carico e scarico magazzino e registra i lotti per la tracciabilità HACCP.",
    features: [
      "Acquisizione di DDT e fatture da file o foto",
      "Carico e scarico della merce di magazzino",
      "Inserimento manuale del lotto per la tracciabilità HACCP"
    ],
    facts: { "Per": "Magazzino e cucina", "Demo": "Fino a 5 file" },
    access: [
      { label: "PIN di prova", note: "per acquisire 5 file", value: "65674306" }
    ],
    accessTitle: "Dati per provare la demo",
    url: "https://caffemuseo.github.io/carico-ddt/",
    cta: "Apri la demo",
    video: "ddt.mp4",
    keywords: "ddt fatture carico scarico magazzino lotto haccp tracciabilità documenti trasporto video",
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>'
  },
  {
    type: "android",
    accent: "#A78BFA", badge: "Offline",
    title: "PassMiki — Gestore Password Android",
    version: "v1.4",
    desc: "Una cassaforte digitale offline per password, PIN e codici, cifrata e salvata esclusivamente sul tuo telefono.",
    features: [
      "Dati cifrati e salvati solo sul dispositivo",
      "Generatore di password sicure con copia rapida",
      "Backup esportabile, senza pubblicità né abbonamenti"
    ],
    facts: { "Per": "Uso personale e aziendale", "Funziona su": "Android" },
    url: "https://github.com/caffemuseo/vetrina/raw/refs/heads/main/app-debug.apk",
    cta: "Scarica APK",
    download: "PassMiki.apk",
    video: "",
    keywords: "passmiki password sicurezza vault pin offline apk android",
    icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  }
];

return { SUPPORT_EMAIL, WHATSAPP_NUMBER, SITE_URL, APPS };
})();
