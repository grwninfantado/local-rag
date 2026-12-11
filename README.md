# COMP 018 Local RAG Agent — Group 04 (BrewPOS) / Peer [G08] (Campus Canteen)

Local Retrieval-Augmented Generation (RAG) agent built strictly to the **COMP 018 Final Examination Baseline Configuration** using Ollama (`llama3.1:8b` + `nomic-embed-text`), ChromaDB, Python, FastAPI, and a React + Tailwind chat UI.

Everything runs **100% locally**—no cloud APIs, no API keys, and no secrets stored in `docs/` or Git.

---

## 1. Prerequisites

Install the following on your machine before setting up the project:

- **Python 3.10+** (tested on Python 3.13)
- **Ollama** running locally on `http://localhost:11434` ([ollama.com](https://ollama.com))
- **Node.js 18+** (for the React + Tailwind chat UI)
- **PostgreSQL 18 + pgAdmin 4 / `psql`** (for Part C live database queries, RBAC tests, maintenance, and backup/restore execution)
- **Git**

---

## 2. Clone the Repository

```powershell
git clone https://github.com/grwninfantado/local-rag.git
cd local-rag
```

---

## 3. Pull the Required Baseline Ollama Models

Pull both required baseline models and verify they are installed:

```powershell
ollama pull llama3.1:8b
ollama pull nomic-embed-text
ollama list
```

Expected output includes `llama3.1:8b` and `nomic-embed-text:latest`.

---

## 4. Set Up Python Virtual Environment & Dependencies

Create the virtual environment and install the exact packages required by the guide:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install ollama chromadb pypdf python-docx pandas openpyxl fastapi uvicorn
```

*(Optional: you may activate the venv with `.\.venv\Scripts\Activate.ps1`, or call `.\.venv\Scripts\python.exe` and `.\.venv\Scripts\uvicorn.exe` directly if PowerShell script execution policy is restricted.)*

---

## 5. Build the ChromaDB Vector Index

The `chroma_db/` folder is excluded from Git and must be built locally from `docs/`.

```powershell
# Remove any old index before rebuilding
if (Test-Path .\chroma_db) { Remove-Item .\chroma_db -Recurse -Force }

# Ingest all 40 corpus files in docs/
.\.venv\Scripts\python.exe ingest.py
```

**Expected result:**
- All **40 files** in `docs/` are indexed with **0 empty (`0 chunks`) files**.
- Final line reports **`Index holds 399 chunks`** (stored in `./chroma_db`).

---

## 6. Run & Test via Terminal (CLI)

Make sure Ollama is running, then test either the plain RAG baseline or the tool-calling agent:

```powershell
# Plain RAG (always 1 retrieval, top-k = 4)
.\.venv\Scripts\python.exe rag.py

# Tool-calling RAG Agent (decides when/how to call search_docs, up to 5 steps)
.\.venv\Scripts\python.exe agent.py
```

---

## 7. Set Up & Run the React + Tailwind Chat UI

### First-Time Frontend Install
> **Windows PowerShell note:** Use `npm.cmd` instead of `npm` if running `.ps1` scripts is disabled on your system.

```powershell
cd chat-ui
npm.cmd install
cd ..
```

### Launch the Full Web UI (2 PowerShell Terminals)

**Terminal 1 — FastAPI Backend (`http://localhost:8000`):**
```powershell
cd local-rag
.\.venv\Scripts\uvicorn.exe api:app --port 8000
```

**Terminal 2 — React + Vite Dev Server (`http://localhost:5173`):**
```powershell
cd local-rag\chat-ui
npm.cmd run dev
```

Open **http://localhost:5173** in your browser. Keep Ollama and both terminals running while chatting.

*(Optional quick API smoke test in another PowerShell window while Terminal 1 is running:)*
```powershell
Invoke-RestMethod -Uri http://localhost:8000/chat -Method Post -ContentType "application/json" `
  -Body '{"session_id":"test1","message":"What backup method does Activity 6 require?"}'
```

---

## 8. Exam Baseline Compliance

Per `COMP018_Final_Examination.pdf` (Section II), all 6 Python scripts follow `local-rag-ollama-guide.pdf` verbatim with **only the two allowed edits**:

1. `common.py`: `CHAT_MODEL = "llama3.1:8b"`
2. `ingest.py`: `TEXT = {".pdf", ".md", ".txt", ".docx", ".sql"}`

Unchanged baseline parameters:
- `EMBED_MODEL = "nomic-embed-text"`
- `CHUNK_CHARS = 1000`, `OVERLAP = 150`, `BATCH = 32`, `ROWS_PER_CHUNK = 10`
- `k = 4`, cosine distance (`hnsw:space: cosine`), persisted in `./chroma_db`
- `NUM_CTX = 8192`, `temperature = 0.2`, `MAX_STEPS = 5`, original `SYSTEM` prompts unchanged

---

## 9. Project Structure

| Path | Purpose |
| :--- | :--- |
| `common.py` | Shared model constants, ChromaDB client (`./chroma_db`), `embed()`, `retrieve()` |
| `tabular.py` | Converts `.csv` / `.xlsx` rows into `col: val` text chunks (`ROWS_PER_CHUNK = 10`) |
| `ingest.py` | Reads `docs/` and upserts chunks/embeddings into `./chroma_db` |
| `rag.py` | Plain retrieve-then-answer CLI script |
| `agent.py` | Tool-calling RAG agent with `search_docs` tool and conversation memory |
| `api.py` | FastAPI wrapper exposing `POST /chat` for the React UI |
| `chat-ui/` | React + Tailwind + Vite browser UI (`http://localhost:5173` -> `http://localhost:8000/chat`) |
| `docs/` | 40 secret-free corpus files across all 9 prefixes (`REF_`, `A2_`, `A3_`, `A4_`–`A6_` `[G08]`, `EX_`, `FB_`, `MT_`) |
| `lessons_pdf/` | Course reference lesson PDFs (outside `docs/`, not indexed) |

---

## 10. Local PostgreSQL Readiness (Part C Checklist)

For live exam execution and re-execution checks in PostgreSQL / pgAdmin, make sure your local PostgreSQL instance has:

- **Own Project (`G04` — BrewPOS):**
  - `grp_brewposdb` (baseline Activity 3 schema + seed + `brewpos_app` runtime role)
  - `grp_brewposdb_restore_test` (restored backup with Midterm fixes `MT_fix_inc01`–`MT_fix_inc05` and least-privilege roles `brewpos_cashier`, `brewpos_auditor`, `brewpos_manager`)
- **Peer Project (`[G08]` — Campus Canteen):**
  - `canteen_db` (schema + seed + Activity 4 roles `canteen_admin`, `canteen_app`, `canteen_report_user` via `canteen_app_grp` and `canteen_readonly_grp`)
  - `canteen_db_test_restore` (restored from `canteen_db_activity6.backup` for Activity 6 verification)
- **Backups stored locally outside Git** (e.g., `Documents\pg_backups\`):
  - `canteen_db_activity6.backup`
  - `grp_brewposdb_baseline.backup`

> **Security Rule:** Never store real database passwords, `.env` files, connection strings with credentials, or password hashes inside `docs/` or this Git repository.

---

## 11. Troubleshooting

| Issue | Cause & Fix |
| :--- | :--- |
| `Error: Failed to fetch` in browser UI | FastAPI backend is not running. Start `.\.venv\Scripts\uvicorn.exe api:app --port 8000` in Terminal 1. |
| `ConnectError` / `ConnectTimeout` on `localhost:11434` | Ollama is not running. Launch the Ollama desktop app or run `ollama serve`. |
| `npm.ps1 cannot be loaded` in PowerShell | Use `npm.cmd install` and `npm.cmd run dev` instead of `npm`. |
| Stale chunks after changing files in `docs/` | Delete `chroma_db/` and re-run `.\.venv\Scripts\python.exe ingest.py`. |
