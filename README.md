<!-- "# GENERATIVE-AI"  -->

# GENERATIVE-AI

Hands-on Generative AI projects, experiments, and workshop learnings built with **Node.js**, **LangChain**, and **LangGraph**.

---

## Featured Project: `quickbot` (CLI AI Assistant)

A modular command-line AI assistant powered by **LangGraph (`StateGraph`)** and **Cohere** (via `@langchain/openai` compatibility layer), featuring custom file tools and persistent local configuration.

### Features

- **Agentic Workflow (`LangGraph`):** Conditional routing between `LLM` and `TOOL` nodes using `StateGraph` and Zod state validation.
- **Custom File Tools (`langchain/tool` + `fs/promises`):**
  - `read_file` — Read file contents from a given path
  - `create_file` — Create new files with generated content
  - `update_file` — Update existing files with targeted edits
  - `list_files` — List files inside the current directory
- **Persistent CLI Config:** Stores and validates the Cohere API key locally in `~/quickbot/config.json`.
- **Interactive Terminal Loop:** Maintains conversation history across turns using `readline/promises`.
- **Modular Architecture:** Clean separation of AI logic (`ai/`), utilities (`utils/`), and CLI entry point (`src/index.js`).

---

## Project Structure

```text
lec-8-cloude-code/
├── src/
│   ├── ai/
│   │   ├── graph.js          # LangGraph StateGraph (LLM <-> TOOL loop)
│   │   ├── model.js          # ChatOpenAI (Cohere compatibility) + bindTools
│   │   └── tool.js           # read_file, create_file, update_file, list_files
│   ├── utils/
│   │   ├── config.utils.js   # API key verification & config file handling
│   │   ├── constant.utils.js # Home & config directory paths
│   │   └── rl.utils.js       # Shared readline interface
│   └── index.js              # CLI entry point
├── package.json
└── package-lock.json
```

---

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/tanushprajapati403-cyber/GENERATIVE-AI.git
   cd GENERATIVE-AI/lec-8-cloude-code
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the CLI assistant**
   ```bash
   node src/index.js
   ```
   On the first run, enter your **Cohere API key** when prompted. It will be validated and saved locally in `~/quickbot/config.json`.

---

## Roadmap & Upcoming Additions

- [x] Modular Node.js CLI architecture with `config.json` persistence
- [x] LangGraph `StateGraph` with `LLM` ↔ `TOOL` conditional routing
- [x] Custom file I/O tools (`read_file`, `create_file`, `update_file`, `list_files`)
- [ ] Human-in-the-Loop (HITL) approval flow before creating/updating files
- [ ] Input/output guardrails & stronger tool-call error handling
- [ ] Evaluations (evals) to test tool selection and response accuracy
