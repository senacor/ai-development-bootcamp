# Tutorial: GitHub Workflows mit Claude Code

**Schwierigkeit:** Einsteiger bis Fortgeschrittene  
**Dauer:** ca. 60–90 Min  
**Voraussetzung:** GitHub-Account, Claude Code installiert, Todo-App aus vorherigen Sessions

---

## Was du lernst

- Was GitHub Actions ist und warum es in professionellen Teams unverzichtbar ist
- Wie ein Workflow aufgebaut ist
- Wie du mit Claude Code Workflows erstellst und debuggst
- Wie Claude direkt in Pull Requests arbeiten kann

---

## Hintergrund: Warum GitHub Workflows?

### Das Problem ohne Workflows

Stell dir vor, dein Team hat 5 Entwickler. Jeder committet Code. Dann passiert folgendes:

```
Dev A pusht Code  →  niemand führt Tests aus  →  Bug landet in Production
Dev B merged PR   →  Code wurde nie gelinted   →  Codebase wird inkonsistent  
Dev C deployed    →  andere Version als getestet →  "Works on my machine"
```

Das sind echte Probleme in echten Teams.

### Die Lösung: CI/CD mit GitHub Actions

**CI = Continuous Integration** – jeder Push löst automatisch Tests aus.  
**CD = Continuous Deployment** – nach erfolgreichen Tests wird automatisch deployed.
![alt text](image.png)
```
Dev pusht Code
      ↓
GitHub Actions startet automatisch
      ↓
┌─────────────────────────────┐
│  Tests laufen               │
│  Linting prüft Code-Stil    │
│  Build wird geprüft         │
└─────────────────────────────┘
      ↓                ↓
   ✅ Alles grün    ❌ Fehler
      ↓                ↓
  PR kann gemergt  Dev bekommt
  werden           Nachricht
```

GitHub Actions macht das vollautomatisch – kein Mensch muss daran denken.

---

## Grundkonzepte

### Workflow, Job, Step

```yaml
# .github/workflows/ci.yml

name: CI                          # Name des Workflows

on: [push, pull_request]          # Trigger: wann läuft er?

jobs:                             # Alle Jobs des Workflows
  test:                           # Name dieses Jobs
    runs-on: ubuntu-latest        # Auf welchem Betriebssystem?

    steps:                        # Schritte in diesem Job
      - name: Code auschecken
        uses: actions/checkout@v4 # Fertige Action von GitHub

      - name: Node installieren
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Dependencies installieren
        run: npm install          # Normaler Shell-Befehl

      - name: Tests ausführen
        run: npm test
```

**Merksätze:**

- Ein **Workflow** hat einen oder mehrere **Jobs**
- Ein **Job** hat mehrere **Steps**
- Ein **Step** ist entweder eine fertige **Action** (`uses:`) oder ein Shell-Befehl (`run:`)
- Jobs laufen parallel, Steps laufen sequenziell

### Trigger

```yaml
on:
  push:                    # Bei jedem Push
    branches: [main]       # Nur auf main

  pull_request:            # Bei jedem PR
    branches: [main]       # Nur wenn Ziel-Branch main ist

  workflow_dispatch:       # Manuell über GitHub UI auslösbar
```

---

## Übung 1: Erster Workflow mit Claude (15 Min)

### Ziel

Einen CI-Workflow erstellen der bei jedem Push Tests ausführt.

### Schritt 1: Projektstruktur vorbereiten

Öffne deine Todo-App aus der vorherigen Session:

```bash
cd todo-app
claude
```

### Schritt 2: Workflow von Claude erstellen lassen

```
Erstelle einen GitHub Actions Workflow für mein Projekt.

Kontext:
- Vanilla JS Todo-App (kein Build-Tool, kein Framework)
- Tests laufen mit: npx serve . & sleep 2 && npx playwright test
- Node Version: 20

Der Workflow soll:
1. Bei jedem Push auf main und bei Pull Requests ausgeführt werden
2. Node 20 installieren
3. Playwright und dessen Browser installieren
4. Die Tests ausführen
5. Bei Fehlern den Job als fehlgeschlagen markieren

Erstelle die Datei unter .github/workflows/ci.yml
```

### Schritt 3: Workflow committen und beobachten

```bash
git add .github/
git commit -m "ci: add GitHub Actions workflow"
git push origin main
```

Öffne dann dein GitHub-Repository → Tab **Actions**.  
Du siehst den Workflow laufen.

### Schritt 4: Einen Fehler provozieren

Brich einen Test absichtlich (ändere einen Assertion-Text in deiner `.feature`-Datei leicht ab), pushe und beobachte wie der Workflow rot wird und GitHub dich benachrichtigt.

---

## Übung 2: Workflow erweitern (15 Min)

### Ziel

Linting und einen separaten Job für verschiedene Node-Versionen hinzufügen.

```
Erweitere meinen bestehenden Workflow in .github/workflows/ci.yml:

1. Füge einen zweiten Job "lint" hinzu der ESLint ausführt
   (ESLint ist noch nicht installiert – füge auch die nötige
   package.json Konfiguration hinzu)

2. Der "test" Job soll erst starten wenn "lint" erfolgreich war
   (needs: lint)

3. Füge eine Matrix-Strategy hinzu: Tests sollen auf
   Node 18 und Node 20 laufen

Erkläre mir nach jeder Änderung was du gemacht hast und warum.
```

**Was du dabei lernst:**

- `needs:` definiert Job-Abhängigkeiten
- `strategy.matrix` führt denselben Job mit verschiedenen Konfigurationen aus
- Parallele vs. sequenzielle Jobs

---

## Übung 3: Secrets und Umgebungsvariablen (10 Min)

Workflows brauchen manchmal API-Keys oder Passwörter – diese dürfen nie im Code stehen.

### Schritt 1: Secret in GitHub hinterlegen

GitHub Repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Name: `MY_API_KEY`  
Value: `test-1234`

### Schritt 2: Secret im Workflow nutzen

```
Erkläre mir wie ich das Secret MY_API_KEY in meinem Workflow
als Umgebungsvariable verfügbar mache, ohne dass es im
Workflow-File selbst sichtbar ist.

Zeige mir auch wie ich prüfen kann ob das Secret gesetzt ist,
ohne den Wert zu loggen.
```

**Wichtig:** GitHub maskiert Secrets automatisch in Logs – aber nur wenn sie über `${{ secrets.NAME }}` eingebunden sind, nie wenn sie hard-coded stehen.

---

## Claude in Pull Requests

Das ist der Schritt der Teams wirklich transformiert: Claude kann automatisch jeden PR reviewen.

### Wie es funktioniert

```
Entwickler öffnet PR
        ↓
GitHub Action startet
        ↓
Claude API liest den PR-Diff
        ↓
Claude schreibt Kommentare direkt in den PR:
  - Code Review Feedback
  - Mögliche Bugs
  - Verbesserungsvorschläge
  - Zusammenfassung der Änderungen
```

### Übung 4: Claude als PR-Reviewer einrichten (20 Min)

#### Schritt 1: Workflow-File von Claude erstellen lassen

```
Erstelle einen GitHub Actions Workflow der Claude als automatischen
PR-Reviewer einbindet.

Der Workflow soll:
1. Bei jedem Pull Request auf main ausgelöst werden
2. Den PR-Diff abrufen (GitHub API)
3. Claude (Anthropic API) mit dem Diff befragen
4. Claudes Antwort als PR-Kommentar posten

Nutze dafür:
- actions/github-script@v7 für GitHub API-Calls
- curl für den Anthropic API-Call
- Das Secret ANTHROPIC_API_KEY

Claude soll reviewen:
- Offensichtliche Bugs
- Fehlende Tests
- Verletzungen unserer Coding-Regeln aus CLAUDE.md
- Eine Zusammenfassung was der PR macht

Halte den Workflow einfach – keine externe Action, nur bash und curl.
```

#### Schritt 2: Secret hinterlegen

GitHub Repository → Settings → Secrets → `ANTHROPIC_API_KEY` → dein API Key

#### Schritt 3: PR öffnen und beobachten

```bash
git checkout -b feature/test-claude-review
# Kleine Änderung machen
echo "// test" >> app.js
git add app.js
git commit -m "test: trigger claude review"
git push origin feature/test-claude-review
```

Öffne dann einen PR auf GitHub und warte ~30 Sekunden.  
Claude postet automatisch einen Review-Kommentar.

---

## Fortgeschritten: PR-Kommentare mit Claude beantworten

Claude kann nicht nur reviewen – er kann auch auf Fragen im PR antworten.

```
Erstelle einen zweiten Workflow der ausgelöst wird wenn jemand
einen PR-Kommentar schreibt der mit "@claude" beginnt.

Der Workflow soll:
1. Den Kommentar-Text extrahieren (ohne "@claude")
2. Den PR-Kontext mitschicken (Diff, Kommentar-Thread)
3. Claude antworten lassen
4. Die Antwort als Reply auf den Kommentar posten

Beispiel:
  Entwickler schreibt: "@claude warum könnte dieser Code memory leaken?"
  Claude antwortet direkt darunter mit einer Erklärung
```

---

## Workflow-Debugging mit Claude

Workflows schlagen fehl – das ist normal. Claude hilft beim Debuggen.

### Prompt-Vorlage für Workflow-Fehler

Wenn ein Workflow fehlschlägt:

1. GitHub Actions → fehlgeschlagener Job → **View raw logs** → Log kopieren
2. Claude Code öffnen, folgenden Prompt nutzen:

```
Mein GitHub Actions Workflow schlägt fehl. Hier der Log:

[LOG HIER EINFÜGEN]

Hier mein Workflow-File:

[WORKFLOW YAML HIER EINFÜGEN]

Analysiere den Fehler, erkläre die Ursache und gib mir
den korrigierten Workflow zurück.
```

### Häufige Fehler und ihre Ursachen

| Fehler | Wahrscheinliche Ursache |
|--------|------------------------|
| `Process completed with exit code 1` | Test oder Script ist fehlgeschlagen |
| `Unable to resolve action` | Action-Version existiert nicht (z.B. `@v5` statt `@v4`) |
| `Context access might be invalid` | Tippfehler in `${{ secrets.NAME }}` |
| `Resource not accessible by integration` | Workflow hat keine Schreibrechte auf Issues/PRs |
| Workflow startet nicht | YAML-Syntax-Fehler – Claude prüfen lassen |

---

## Checkliste: Production-Ready Workflow

Bevor ein Workflow in ein echtes Projekt kommt, sollte er folgendes erfüllen:

```
□ Timeout gesetzt (kein Workflow läuft ewig)
  timeout-minutes: 10

□ Permissions explizit definiert (Principle of Least Privilege)
  permissions:
    contents: read
    pull-requests: write

□ Secrets nie in run:-Blöcken geloggt

□ Caching für Dependencies eingebaut
  uses: actions/cache@v4

□ Sinnvoller Name für jeden Step (nicht "Run step 1")

□ Workflow läuft auf dem richtigen Trigger
  (push auf main UND pull_request, nicht nur push)
```

Lass Claude diese Checkliste auf deinen Workflow anwenden:

```
Reviewed meinen Workflow in .github/workflows/ci.yml
anhand dieser Checkliste und wende alle fehlenden Punkte an:

[CHECKLISTE HIER EINFÜGEN]

Erkläre jede Änderung die du machst.
```

---

## Zusammenfassung: Was wann nutzen

| Situation | Tool |
|-----------|------|
| Tests bei jedem Push | `push` Trigger + Test-Job |
| Code-Qualität sichern | `pull_request` Trigger + Lint-Job |
| Automatischer Code Review | Claude API im `pull_request` Workflow |
| Fragen im PR beantworten | `issue_comment` Trigger + Claude API |
| Deployment nach Merge | `push` auf `main` + Deploy-Job mit `needs: test` |
| Nightly Build | `schedule` Trigger mit Cron-Syntax |

---

## Nächste Schritte

Nach dieser Session bist du bereit für:

1. **Branch Protection Rules** – PRs können nur gemergt werden wenn CI grün ist
2. **Environments & Deployment** – Staging und Production Deployments mit Approval-Gates
3. **Reusable Workflows** – Workflows die mehrere Repositories teilen
4. **Claude Code als Agent im Workflow** – Claude Code nicht nur als Reviewer, sondern als Codefix-Agent der selbst Commits macht

---

*Tipp: Schreibe deinen Workflow immer zuerst mit Claude, führe ihn aus, und lass Claude dann den Output reviewen. Der Feedback-Loop ist schneller als jede Dokumentation.*
