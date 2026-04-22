# Übung: Webseiten testen mit Playwright MCP & Claude Code

---

## Was du lernst

- Was Playwright ist und warum es für Browser-Tests genutzt wird
- Was ein MCP-Server ist und wie Claude Code ihn nutzt
- Wie BDD-Tests mit Gherkin aussehen
- Wie Claude Code und Playwright MCP zusammenarbeiten

---

## Hintergrund: Die drei Konzepte

### Playwright

Playwright ist eine Library von Microsoft, mit der du einen Browser automatisieren kannst – so als würde ein Roboter deine Maus und Tastatur bedienen.

```
Du schreibst Code  →  Playwright öffnet Chrome  →  klickt, tippt, prüft
```

Playwright kann:
- Seiten öffnen und navigieren
- Formulare ausfüllen und Buttons klicken
- Prüfen ob bestimmte Texte oder Elemente sichtbar sind
- Screenshots machen

---

### MCP – Model Context Protocol

MCP ist ein Standard, über den Claude Code mit externen Tools sprechen kann.  
Ein **MCP-Server** ist ein kleines Programm, das Claude Werkzeuge zur Verfügung stellt.

```
Claude Code  →  spricht mit MCP-Server  →  MCP-Server steuert Playwright  →  Browser
```

Der Playwright-MCP-Server gibt Claude Werkzeuge wie:
- „Öffne diese URL"
- „Klicke auf diesen Button"
- „Prüfe ob dieser Text sichtbar ist"
- „Mach einen Screenshot"

Claude muss also keinen Playwright-Code schreiben – Claude *benutzt* Playwright direkt durch den MCP-Server.

---

### BDD – Behaviour Driven Development

BDD beschreibt Tests in menschlicher Sprache, bevor Code geschrieben wird.  
Das Format heißt **Gherkin** und sieht so aus:

```gherkin
Feature: Benutzer-Login

  Scenario: Erfolgreicher Login
    Given ich bin auf der Login-Seite
    When ich "admin" als Benutzername eingebe
    And ich "geheim" als Passwort eingebe
    And ich auf "Einloggen" klicke
    Then sehe ich "Willkommen, admin"
```

**Warum BDD?**
- Jeder (auch Nicht-Entwickler) versteht was getestet wird
- Die Szenarien entstehen vor dem Code → du denkst zuerst über Verhalten nach
- Claude kann aus Gherkin direkt Testschritte ableiten

---

## Setup

### Schritt 1: Playwright MCP installieren

```bash
npm install -g @playwright/mcp
npx playwright install chromium
```

### Schritt 2: MCP in Claude Code konfigurieren

Erstelle oder ergänze `.claude/mcp.json` in deinem Home-Verzeichnis:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp"]
    }
  }
}
```

### Schritt 3: Claude Code starten und prüfen

```bash
claude
```

In Claude Code eingeben:
```
/mcp
```

Du solltest `playwright` in der Liste der verfügbaren MCP-Server sehen.

---

## Die Übung

Du testest die öffentliche Demo-Seite: **https://demo.playwright.dev/todomvc**

Das ist eine fertige Todo-App – perfekt zum Üben, weil du nichts selbst bauen musst.

---

### Teil 1: Erkunden (10 Min)

Öffne zuerst die Seite im Browser selbst: https://demo.playwright.dev/todomvc

Beantworte für dich:
- Was kann der Nutzer tun?
- Welche Elemente siehst du (Input, Buttons, Liste)?
- Was passiert wenn du ein Todo abhakst?

---

### Teil 2: Gherkin-Szenarien schreiben (10 Min)

Erstelle eine Datei `tests/todo.feature`:

```gherkin
Feature: Todo App – Grundfunktionen

  Background:
    Given ich bin auf der Todo-App-Seite

  Scenario: Neues Todo hinzufügen
    When ich "Milch kaufen" als Todo eingebe und Enter drücke
    Then sehe ich "Milch kaufen" in der Liste

  Scenario: Todo als erledigt markieren
    Given ich habe das Todo "Sport machen" erstellt
    When ich das Todo "Sport machen" abhake
    Then ist "Sport machen" als erledigt markiert

  Scenario: Todo löschen
    Given ich habe das Todo "Altes Todo" erstellt
    When ich "Altes Todo" lösche
    Then ist "Altes Todo" nicht mehr in der Liste

  Scenario: Todos filtern
    Given ich habe "Aufgabe A" als erledigt markiert
    And ich habe "Aufgabe B" noch offen
    When ich auf "Active" filtere
    Then sehe ich "Aufgabe B"
    And sehe ich "Aufgabe A" nicht
```

---

### Teil 3: Mit Claude Code und Playwright MCP testen (25 Min)

Starte Claude Code im Projektordner:

```bash
claude
```

#### Aufgabe 3.1 – Erstes Szenario manuell ausführen lassen

Gib Claude folgenden Prompt ein:

```
Bitte führe das erste Gherkin-Szenario aus meiner Datei tests/todo.feature aus.

Nutze den Playwright MCP-Server dafür.
Öffne https://demo.playwright.dev/todomvc,
füge das Todo "Milch kaufen" hinzu
und prüfe ob es in der Liste erscheint.

Mach nach jedem Schritt einen Screenshot.
```

Beobachte wie Claude:
1. Den MCP-Server anspricht
2. Den Browser öffnet
3. Schritte ausführt
4. Screenshots liefert

---

#### Aufgabe 3.2 – Szenario mit Fehler provozieren

```
Führe Szenario 3 aus (Todo löschen).
Aber prüfe am Ende ob "Altes Todo" NOCH in der Liste ist
(also das Gegenteil vom erwarteten Verhalten).
Erkläre mir was du siehst und warum der Test fehlschlägt.
```

Ziel: Du siehst wie ein fehlgeschlagener Test aussieht und was Claude dazu sagt.

---

#### Aufgabe 3.3 – Filter-Szenario komplett durchführen

```
Führe Szenario 4 (Todos filtern) aus tests/todo.feature vollständig aus.

Gehe dabei so vor:
1. Öffne die Seite
2. Erstelle beide Todos
3. Hake "Aufgabe A" ab
4. Klicke auf "Active"
5. Prüfe die Sichtbarkeit beider Todos
6. Berichte das Ergebnis im Format:
   ✅ Schritt X: [was du gemacht hast] → [was du gesehen hast]
   ❌ Schritt X: [was du gemacht hast] → [was du erwartet hast] vs. [was du gesehen hast]
```

---

### Teil 4: Eigenes Szenario (10 Min)

Schreibe selbst ein neues Gherkin-Szenario für diese Situation:

> Der Nutzer gibt ein leeres Todo ein (drückt Enter ohne Text) – es soll kein leeres Todo erscheinen.

```gherkin
  Scenario: Leeres Todo wird nicht hinzugefügt
    # Schreib hier dein Szenario...
```

Lass Claude es danach ausführen:

```
Führe mein neues Szenario "Leeres Todo wird nicht hinzugefügt" aus.
Ich bin gespannt ob die App das korrekt verhindert.
```

---

## Reflexion

Beantworte nach der Übung:

1. **Was hat Claude über MCP gemacht,** das du ohne MCP selbst hättest coden müssen?
2. **Wo war Gherkin hilfreich** als Kommunikationsformat zwischen dir und Claude?
3. **Was hat nicht funktioniert** oder war unklar? (Das ist wertvoller als was funktioniert hat.)

---

## Nächste Schritte

Wenn du mehr möchtest:

**Playwright-Tests generieren lassen:**
```
Schreibe mir auf Basis von tests/todo.feature echte Playwright-Testdateien
in JavaScript (Playwright Test Runner).
Eine Datei pro Feature-Szenario.
```

**Page Object Model einführen:**
```
Refactore die Tests auf das Page Object Model Pattern.
Erstelle eine TodoPage-Klasse die alle Selektoren kapselt.
```

**CI einrichten:**
```
Erstelle eine GitHub Actions Workflow-Datei die die Playwright-Tests
bei jedem Push auf main ausführt.
```

---

## Troubleshooting

| Problem | Lösung |
|---------|--------|
| `/mcp` zeigt keinen playwright-Eintrag | `mcp.json` prüfen, Claude Code neu starten |
| `npx playwright install` schlägt fehl | `sudo npx playwright install-deps` ausführen |
| Claude findet Element nicht | Screenshot anfordern, Selektor gemeinsam debuggen |
| MCP-Server startet nicht | `npx @playwright/mcp --version` im Terminal testen |
