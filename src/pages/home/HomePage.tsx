import styles from "./HomePage.module.scss";
import { useNavigate } from "react-router-dom";

const assignments = [
  {
    id: 1,
    title: "Introduction to SQL",
    description:
      "Learn the fundamentals of SQL: SELECT, FROM, and WHERE clauses.",
    difficulty: 1,
    score: null,
    attempted: true,
  },
  {
    id: 2,
    title: "SQL vs NoSQL",
    description:
      "Understand the key differences between relational and non-relational databases.",
    difficulty: 1,
    score: null,
    attempted: false,
  },
  {
    id: 3,
    title: "Introduction to PostgreSQL",
    description:
      "Get started with PostgreSQL: data types, constraints, and basic operations.",
    difficulty: 2,
    score: null,
    attempted: false,
  },
  {
    id: 4,
    title: "Introduction to MongoDB",
    description:
      "Explore document-based storage and compare it to SQL paradigms.",
    difficulty: 2,
    score: null,
    attempted: false,
  },
  {
    id: 5,
    title: "Joins & Relationships",
    description:
      "Master INNER, LEFT, RIGHT, and FULL OUTER JOINs across multiple tables.",
    difficulty: 3,
    score: null,
    attempted: false,
  },
  {
    id: 6,
    title: "Aggregations & Grouping",
    description: "Use GROUP BY, HAVING, COUNT, SUM, AVG to summarize datasets.",
    difficulty: 3,
    score: null,
    attempted: false,
  },
  {
    id: 7,
    title: "Subqueries & CTEs",
    description:
      "Write powerful nested queries and Common Table Expressions for complex logic.",
    difficulty: 4,
    score: null,
    attempted: false,
  },
  {
    id: 8,
    title: "Window Functions",
    description:
      "Leverage RANK, ROW_NUMBER, LAG, LEAD and PARTITION BY for analytics.",
    difficulty: 5,
    score: null,
    attempted: false,
  },
  {
    id: 9,
    title: "Indexing & Performance",
    description:
      "Learn how indexes work and how to write performant SQL queries.",
    difficulty: 4,
    score: null,
    attempted: false,
  },
  {
    id: 10,
    title: "Scope and Jobs in SQL",
    description:
      "Explore career paths for SQL professionals and real-world applications.",
    difficulty: 1,
    score: null,
    attempted: false,
  },
];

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

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.heroStrip}>
        <div className={styles.heroText}>
          <h1>SQL Challenges</h1>
          <p>Pick a challenge, write your query, earn your score.</p>
        </div>
        <div className={styles.meta}>
          <span className={styles.metaPill}>
            {assignments.filter((a) => a.attempted).length} /{" "}
            {assignments.length} Completed
          </span>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.thSno}>#</th>
              <th className={styles.thTitle}>Challenge</th>
              <th className={styles.thDiff}>Difficulty</th>
              <th className={styles.thScore}>Score</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a, i) => {
              const diff = difficultyLabel(a.difficulty);
              return (
                <tr
                  key={a.id}
                  className={styles.row}
                  onClick={() => navigate(`/sql/${a.id}`)}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <td className={styles.tdSno}>{i + 1}</td>
                  <td className={styles.tdTitle}>
                    <span className={styles.titleText}>{a.title}</span>
                    <span className={styles.descText}>{a.description}</span>
                  </td>
                  <td className={styles.tdDiff}>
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
                  </td>
                  <td className={styles.tdScore}>
                    {a.attempted ? (
                      <span className={styles.scoreVal}>{a.score ?? "—"}</span>
                    ) : (
                      <span className={styles.notAttempted}>Not Attempted</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
