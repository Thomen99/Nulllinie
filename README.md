# Nulllinie 📱

**Schulden & Leben verwalten — für die Schweiz**

---

## 🚀 Deploy auf Vercel (kostenlos, 5 Minuten)

### Option A — GitHub (empfohlen)

1. Gehe zu **github.com** → neues Repository erstellen → "nulllinie"
2. Lade alle Dateien dieses Ordners hoch
3. Gehe zu **vercel.com** → "New Project" → GitHub Repository auswählen
4. Einfach auf **Deploy** klicken — Vercel erkennt Vite automatisch
5. Du bekommst eine URL wie `nulllinie.vercel.app`

### Option B — Vercel CLI (direkt)

```bash
npm install -g vercel
cd nulllinie
npm install
vercel
```

---

## 📱 Als App auf Samsung installieren

1. Öffne die Vercel-URL in **Chrome** auf deinem Samsung
2. Tippe auf die **drei Punkte** (oben rechts)
3. Wähle **"Zum Startbildschirm hinzufügen"**
4. Name bestätigen → **Hinzufügen**

✅ Fertig! Nulllinie erscheint als App-Icon auf deinem Homescreen.  
Startet im Vollbild ohne Browser-Leiste — genau wie eine native App.

---

## 💻 Lokal entwickeln

```bash
npm install
npm run dev
```

Öffne `http://localhost:5173`

---

## 📦 Build für Produktion

```bash
npm run build
```

---

## 🎨 Tech Stack

- **React 18** + **Vite**
- Kein externes CSS-Framework — alles inline styles
- **localStorage** für Datenpersistenz
- **PWA** ready — installierbar auf iOS & Android

---

*Made with 💜 in 🇨🇭*
