# Dienste und Konten der Website

Übersicht über alles, was außerhalb dieses Repos für die Website läuft. Sie ist für
den Verein geschrieben, damit klar ist, welche Konten es gibt, was ohne sie
ausfällt und wo Fristen laufen. Die technischen Hintergründe stehen im
[RUNBOOK](RUNBOOK.md), die Angaben für die Datenschutzerklärung in
[client/DATENSCHUTZ-ANGABEN-2026-07-24.md](client/DATENSCHUTZ-ANGABEN-2026-07-24.md).

Stand: 6. Dezember 2026.

**Pflege:** Die Spalten „Konto-Inhaber" und „Frist / Kosten" sind bewusst leer,
weil das niemand aus dem Code ablesen kann. Bitte einmal ausfüllen und bei jedem
Wechsel nachtragen. **Keine Passwörter, Schlüssel oder private Mailadressen in
diese Datei schreiben.** Das Repo ist öffentlich. Zugangsdaten gehören in den
Passwortmanager des Vereins.

## 1. Ohne diese Dienste ist die Seite weg

| Dienst                 | Wofür                                                                      | Konto-Inhaber | Frist / Kosten | Wenn er ausfällt                                                       |
| ---------------------- | -------------------------------------------------------------------------- | ------------- | -------------- | ---------------------------------------------------------------------- |
| Vercel (Team `svnord`) | Hosting, Builds, automatisches Deployen. Kostenloser Hobby-Plan.           |               |                | Seite offline oder keine Deploys                                       |
| Neon (Postgres)        | alle Inhalte aus dem Admin (News, Teams, Personen, Seitentexte). Frankfurt | zu klären     |                | Seiten mit Inhalten aus der Datenbank fallen aus                       |
| Vercel Blob            | hochgeladene Bilder und Sponsorenlogos (Hobby: 1 GB frei)                  |               |                | Bilder fehlen                                                          |
| GitHub (Org `svnord`)  | Code, Prüfungen (CI), Auslöser für Deploys                                 |               |                | Keine Änderungen und Deploys mehr möglich, die Live-Seite läuft weiter |
| Strato                 | `svnord.de`: Domain, DNS und E-Mail (MX bei Strato, nie ändern)            |               |                | Seite und Vereinsmail weg                                              |
| Wix                    | DNS der alten Domain `svnord-lerchenau.de` (nur Weiterleitung)             |               |                | Nur die Weiterleitung auf `www.svnord.de` fällt aus                    |

## 2. Funktionen, die ausfallen können, ohne dass die Seite stirbt

| Dienst                    | Wofür                                                                 | Konto-Inhaber | Frist / Kosten | Wenn er ausfällt                                  |
| ------------------------- | --------------------------------------------------------------------- | ------------- | -------------- | ------------------------------------------------- |
| OpenAI                    | Nord-Assistent (`/api/chat`)                                          | zu klären     | nutzungsabh.   | Chat antwortet mit Fehler                         |
| Resend                    | Mails aus Kontaktformular und Spielerpass                             | zu klären     |                | Formulare speichern, aber es geht keine Mail raus |
| Firecrawl                 | holt den Fanshop (11teamsports) für `/shop`, optional                 | zu klären     |                | Die Seite holt den Shop direkt, ohne Firecrawl    |
| BFV-Widget-API            | Spielpläne, Tabellen, Kader (kein Konto, kein Schlüssel)              | keins         | kostenlos      | Sport-Bereiche leer                               |
| FuPa-API (`api.fupa.net`) | Tabellen, Spiele, Torjäger (kein Konto, nicht offiziell dokumentiert) | keins         | kostenlos      | Sport-Bereiche leer                               |
| OpenFreeMap               | Kartenkacheln für die Anfahrtskarte (kein Konto)                      | keins         | kostenlos      | Karte bleibt leer                                 |
| Vereinsplaner             | Beitrittsformulare unter `/mitgliedschaft`                            |               |                | Formular-Links gehen ins Leere                    |
| Featurebase               | Portal für Änderungswünsche (`svnord.featurebase.app`)                |               |                | Link führt nirgendwohin                           |
| HiDrive (Strato)          | Chronik-Zeitschriften als geteilter Link                              |               |                | Link auf der Chronik-Seite tot                    |
| Instagram                 | Teaser auf der Startseite, Link im Footer                             |               |                | Teaser leer                                       |

Nur Links, ohne eigenes Konto: Google Maps (Anfahrt), WhatsApp (`wa.me`),
fussball.de, die Seiten der Sponsoren und die Hilfsangebote auf der
Schutzseite. Schriftarten werden beim Build geladen, die Seite fragt zur
Laufzeit keine Google-Fonts-Server an.

## 3. Offene Punkte

1. **Domain-Verlängerung.** Wann laufen `svnord.de` (Strato) und
   `svnord-lerchenau.de` (Wix) aus, und wer zahlt? Ein abgelaufener Domainvertrag
   nimmt die Seite vom Netz. Fristen in die Tabelle eintragen und einen Termin im
   Vereinskalender setzen.
2. **Konten beim Entwickler.** Neon und vermutlich Resend, eventuell auch OpenAI
   und Firecrawl sind nicht auf den Verein angelegt. Pro Konto klären: Wer hat
   den Schlüssel erzeugt, und wer kann ihn ersetzen? Neon wird gerade übertragen.
3. **Neon-Kontingent.** Am 25. Juli 2026 war das Rechenkontingent aufgebraucht,
   und Abfragen schlugen fehl (Details im RUNBOOK). Beim Transfer prüfen, welcher
   Tarif läuft.
4. **Vorschauen teilen die Produktionsdatenbank.** Ein Speichern im Admin einer
   Vorschau ändert Live-Inhalte.
5. **Kein unabhängiges Backup.** Neon hält nur wenige Stunden Verlauf. Empfohlen
   ist ein regelmäßiger `pg_dump` an einen privaten Ort (siehe RUNBOOK).
6. **OpenAI-Kosten.** Ein Monatslimit im OpenAI-Konto setzen, damit ein
   Missbrauch von `/api/chat` nicht teuer wird.
7. **Resend-Absender.** Mails gehen noch von einer privaten Domain des
   Entwicklers aus. Umstellung auf `svnord.de` ist im RUNBOOK beschrieben.
8. **Nur ein Vercel-Mitglied.** Auf dem Hobby-Plan gibt es keine weiteren
   Teammitglieder. Wer außer dem Hauptverantwortlichen kommt notfalls an das
   Konto? 2FA und Wiederherstellungswege prüfen.
9. **Hobby-Bedingungen.** Vercel Hobby ist für nicht-kommerzielle Nutzung
   gedacht. Ob die Nutzung durch den Verein (Sponsorenlogos) in Ordnung ist,
   steht in den Nutzungsbedingungen von Vercel und ist noch nicht geprüft.
10. **Passwort- und 2FA-Liste.** Eine Liste im Passwortmanager des Vereins
    („Dienst, Konto, Inhaber, 2FA ja/nein") löst die meisten Punkte oben.

## 4. Überwachung

- Vercel schickt E-Mails, bevor Nutzungsgrenzen erreicht werden. Unter
  „Settings → My Notifications" sollten Deployment-Fehler und Domain-Hinweise
  an eine Adresse gehen, die jemand liest.
- Die Nutzung (Fast Origin Transfer und Active CPU liegen am nächsten an ihren
  Grenzen) einmal im Monat unter „Usage" im Vercel-Team ansehen.
- Ein Erreichbarkeits-Check der Seite ist als GitHub-Action
  (`.github/workflows/uptime.yml`) vorbereitet.
