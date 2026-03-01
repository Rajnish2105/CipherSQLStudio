# CipherSQLStudio

A simple React + Vite application for practicing SQL queries with hints from an LLM.

> **⚠️ Warning:** This project is currently under development. It has not been built for production yet. The instructions below will get the development server running, but some features may be incomplete.

---

## Getting Started 🚀

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   # or `npm start` if you have the script mapped in package.json
   ```

   The app will be available at http://localhost:3000 (or whichever port Vite assigns).

3. **Build for production** (not implemented yet)

   ```bash
   npm run build
   ```

   _Note: the build command is included for future use but has not been tested or completed._

## Project Workflow 📋

The user journey through the application looks like this:

1. **Landing Page (`/`)**
   - The user arrives at the landing page and clicks **"Start Practicing"**.

2. **Home Page (`/home`)**
   - A table of available SQL chapters is displayed.
   - The user selects a chapter by clicking on it.

3. **Practice Page (`/sql/[id]`)**
   - The selected chapter's exercise is loaded.
   - When the user clicks **"No hint"**, a request is sent to the LLM to generate a hint. The hint is shown (not the full solution).
   - When the user clicks **"Run"**, a SQL query is executed in one of two possible environments:
     - **Browser sandbox:** each user gets an isolated in-memory SQL instance.
     - **Cloud-hosted database:** queries run against a shared host with the session wrapped in a transaction/rollback so the underlying data never changes.

### Workflow Diagram

```
[Landing Page] --click--> [Home Page (chapter list)]
      |
      v
[Practice Page /sql/[id]] --No Hint--> [LLM request -> hint displayed]
                         --Run Query--> [Sandbox or Cloud SQL -> results]
```

---

## Notes & Future Work

- The hint system relies on an LLM; ensure API keys/configuration are set in environment variables.
- Database execution mode is still under consideration; choose between client-side sandbox or cloud SQL server.

Feel free to modify or expand this documentation as development progresses.
