import styles from "./SqlEditorPage.module.scss";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import Editor, { OnMount } from "@monaco-editor/react";

type AgentResponse = {
  hint: string;
  correct: boolean;
  explanation: string;
};

const assignments: Record<
  string,
  {
    id: number;
    title: string;
    description: string;
    difficulty: number;
    score: number | null;
    attempted: boolean;
    question: string;
    schema: string;
    sampleData: string;
  }
> = {
  "1": {
    id: 1,
    title: "Introduction to SQL",
    description:
      "Learn the fundamentals of SQL: SELECT, FROM, and WHERE clauses.",
    difficulty: 1,
    score: 100,
    attempted: true,
    question:
      "Write a SQL query to retrieve the names and emails of all users who signed up after January 1, 2023, ordered by signup date in descending order.",
    schema: `CREATE TABLE users (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100),
  email     VARCHAR(150) UNIQUE,
  signup_at TIMESTAMP
);`,
    sampleData: `INSERT INTO users (name, email, signup_at) VALUES
  ('Alice Johnson', 'alice@example.com', '2023-02-10'),
  ('Bob Smith',     'bob@example.com',   '2022-11-05'),
  ('Priya Nair',    'priya@example.com', '2023-07-22'),
  ('Carlos Ruiz',   'carlos@example.com','2023-01-15');`,
  },
  "2": {
    id: 2,
    title: "SQL vs NoSQL",
    description:
      "Understand the key differences between relational and non-relational databases.",
    difficulty: 1,
    score: 100,
    attempted: true,
    question:
      "Given a table of database systems, write a query that returns only the SQL-type databases sorted alphabetically by name.",
    schema: `CREATE TABLE db_systems (
  id      SERIAL PRIMARY KEY,
  name    VARCHAR(100),
  type    VARCHAR(50),
  year    INT
);`,
    sampleData: `INSERT INTO db_systems (name, type, year) VALUES
  ('PostgreSQL', 'SQL',   1996),
  ('MongoDB',    'NoSQL', 2009),
  ('MySQL',      'SQL',   1995),
  ('Redis',      'NoSQL', 2009),
  ('SQLite',     'SQL',   2000);`,
  },
  "5": {
    id: 5,
    title: "Joins & Relationships",
    description: "Master INNER, LEFT, RIGHT, and FULL OUTER JOINs.",
    difficulty: 3,
    score: null,
    attempted: false,
    question:
      "Write a query that returns each employee's name along with their department name. Include employees who haven't been assigned to a department yet.",
    schema: `CREATE TABLE employees (
  id      SERIAL PRIMARY KEY,
  name    VARCHAR(100),
  dept_id INT
);

CREATE TABLE departments (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(100)
);`,
    sampleData: `INSERT INTO departments (name) VALUES ('Engineering'), ('Design'), ('Marketing');
INSERT INTO employees (name, dept_id) VALUES
  ('Aisha Kumar',  1),
  ('Ben Torres',   2),
  ('Chloe Park',   NULL),
  ('David Wang',   1);`,
  },
};

const difficultyLabel = (d: number) => {
  const map: Record<number, { label: string; color: string }> = {
    1: { label: "Easy", color: "#10b981" },
    2: { label: "Medium", color: "#f59e0b" },
    3: { label: "Hard", color: "#f97316" },
    4: { label: "Expert", color: "#ef4444" },
    5: { label: "Master", color: "#a855f7" },
  };
  return map[d] ?? { label: "Easy", color: "#10b981" };
};

const DEFAULT_ASSIGNMENT = {
  id: 0,
  title: "Challenge Not Found",
  description: "This assignment does not exist.",
  difficulty: 1,
  score: null,
  attempted: false,
  question: "No question available.",
  schema: "",
  sampleData: "",
};

export default function SqlEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const assignment = (id && assignments[id]) || DEFAULT_ASSIGNMENT;
  const diff = difficultyLabel(assignment.difficulty);

  const editorRef = useRef<any>(null);
  const [query, setQuery] = useState(
    `-- Write your SQL query here\nSELECT * FROM users LIMIT 10;`,
  );
  const [hint, setHint] = useState<string | null>(null);
  const [results, setResults] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"schema" | "data">("schema");
  const [isHintLoading, setIsHintLoading] = useState<boolean>(false);

  const handleEditorMount: OnMount = (editor) => {
    editorRef.current = editor;
    // Ctrl+Enter / Cmd+Enter to run
    editor.addCommand(
      // Monaco.KeyMod.CtrlCmd | Monaco.KeyCode.Enter
      2048 | 3, // KeyMod.CtrlCmd = 2048, KeyCode.Enter = 3
      () => handleRun(),
    );
  };

  const handleRun = () => {
    const currentQuery = editorRef.current
      ? editorRef.current.getValue()
      : query;
    setQuery(currentQuery);
    setResults(
      "Query executed successfully.\n\n(Connect your backend to see real results here.)",
    );
  };

  const handleHint = async () => {
    setIsHintLoading(true);
    try {
      const sendingData = {
        question: assignment.question,
        myans: editorRef.current.getValue(),
      };

      console.log("data: ", sendingData);
      const response = await fetch("http://127.0.0.1:5100/hint", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendingData),
      });

      const data: AgentResponse = await response.json();
      setHint(data.hint + " " + data.explanation);
    } catch (e) {
      console.log("agent failed: ", e);
    } finally {
      setIsHintLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      {/* Back button */}
      <button className={styles.back} onClick={() => navigate("/home")}>
        ← Back to Challenges
      </button>

      <div className={styles.layout}>
        {/* ── Left: Editor ── */}
        <div className={styles.editorPane}>
          {/* Context Tabs */}
          <div className={styles.contextTabs}>
            <button
              className={activeTab === "schema" ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab("schema")}
            >
              Schema
            </button>
            <button
              className={activeTab === "data" ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab("data")}
            >
              Sample Data
            </button>
          </div>
          <div className={styles.contextBox}>
            <pre className={styles.codeBlock}>
              {activeTab === "schema"
                ? assignment.schema || "-- No schema provided"
                : assignment.sampleData || "-- No sample data provided"}
            </pre>
          </div>

          {/* Editor */}
          <div className={styles.editorLabel}>
            SQL Editor
            <span className={styles.editorHint}>Ctrl+Enter to run</span>
          </div>
          <div className={styles.editorBox}>
            <Editor
              height="100%"
              defaultLanguage="sql"
              defaultValue={query}
              theme="vs-dark"
              onMount={handleEditorMount}
              onChange={(val) => setQuery(val ?? "")}
              options={{
                fontSize: 14,
                fontFamily:
                  "'Cascadia Code', 'Fira Code', 'Roboto Mono', monospace",
                fontLigatures: true,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                wordWrap: "on",
                lineNumbers: "on",
                renderLineHighlight: "line",
                cursorBlinking: "smooth",
                smoothScrolling: true,
                padding: { top: 16, bottom: 16 },
                suggest: { showKeywords: true },
                quickSuggestions: true,
                tabSize: 2,
              }}
            />
          </div>

          <div className={styles.editorActions}>
            <button className={styles.runBtn} onClick={handleRun}>
              ▶ Run Query
            </button>
            <button
              className={styles.clearBtn}
              onClick={() => {
                setQuery("");
                editorRef.current?.setValue("");
              }}
            >
              Clear
            </button>
          </div>

          {/* Results */}
          {results !== null && (
            <div className={styles.results}>
              <div className={styles.resultsLabel}>Results</div>
              <pre className={styles.resultsContent}>{results}</pre>
            </div>
          )}
        </div>

        {/* ── Right: Info Panel ── */}
        <div className={styles.infoPane}>
          <div className={styles.infoBadgeRow}>
            <span
              className={styles.diffBadge}
              style={{
                color: diff.color,
                borderColor: diff.color,
                background: diff.color + "18",
              }}
            >
              {diff.label}
            </span>
            {assignment.attempted ? (
              <span className={styles.scoreBadge}>
                Score: {assignment.score ?? "—"}
              </span>
            ) : (
              <span className={styles.notAttempted}>Not Attempted</span>
            )}
          </div>

          <h2 className={styles.assignTitle}>{assignment.title}</h2>
          <p className={styles.assignDesc}>{assignment.description}</p>

          <div className={styles.divider} />

          <div className={styles.questionLabel}>Question</div>
          <p className={styles.question}>{assignment.question}</p>

          <div className={styles.divider} />

          {/* Hint Section */}
          <div className={styles.hintSection}>
            <div className={styles.hintHeader}>
              <span className={styles.hintTitle}>🧠 AI Hint</span>
              <button className={styles.hintBtn} onClick={handleHint}>
                {isHintLoading ? <div className={styles.loader} /> : "Get Hint"}
              </button>
            </div>
            <div className={styles.hintBox}>
              {hint ? (
                <p className={styles.hintText}>{hint}</p>
              ) : (
                <p className={styles.hintPlaceholder}>
                  {hint
                    ? hint
                    : "Click Get Hint to get a nudge from the AI — no full solutions, just the right push."}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
