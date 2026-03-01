import styles from "./LandingPage.module.scss";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: "⚡",
    title: "Real-Time Execution",
    desc: "Run SQL queries instantly against live PostgreSQL sandboxes. See results the moment you hit execute.",
  },
  {
    icon: "🧠",
    title: "AI-Powered Hints",
    desc: "Stuck? Get intelligent guidance from our LLM — nudges and hints, not giveaways. You still have to earn it.",
  },
  {
    icon: "📊",
    title: "Curated Challenges",
    desc: "From basic SELECTs to complex multi-table JOINs and window functions. Progress at your own pace.",
  },
  {
    icon: "🎯",
    title: "Interview Prep",
    desc: "Modeled after real SQL interview questions from top tech companies. Practice what actually matters.",
  },
  {
    icon: "🏆",
    title: "Score Tracking",
    desc: "Every solved challenge earns you a score. Track your progress and see where you stand.",
  },
  {
    icon: "🔐",
    title: "Safe Sandboxes",
    desc: "Each assignment runs in an isolated database environment. Break things freely — that's how you learn.",
  },
];

const stats = [
  { value: "200+", label: "SQL Challenges" },
  { value: "50K+", label: "Queries Executed" },
  { value: "12K+", label: "Students Enrolled" },
  { value: "95%", label: "Interview Success Rate" },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroContent}>
          <div className={styles.badge}>🚀 Now with AI Hint Engine</div>
          <h1 className={styles.heroTitle}>
            Master SQL.
            <br />
            <span className={styles.gradient}>One Query at a Time.</span>
          </h1>
          <p className={styles.heroDesc}>
            CipherSQLStudio is a browser-based SQL learning platform where you
            write real queries, get instant results, and level up through
            curated challenges built for developers who mean business.
          </p>
          <div className={styles.heroCtas}>
            <button
              className={styles.ctaPrimary}
              onClick={() => navigate("/home")}
            >
              Start Practicing →
            </button>
            <button
              className={styles.ctaSecondary}
              onClick={() => navigate("/about")}
            >
              Learn More
            </button>
          </div>
        </div>

        <div className={styles.heroCode}>
          <div className={styles.codeWindow}>
            <div className={styles.windowBar}>
              <span className={styles.dot} style={{ background: "#ef4444" }} />
              <span className={styles.dot} style={{ background: "#f59e0b" }} />
              <span className={styles.dot} style={{ background: "#10b981" }} />
              <span className={styles.windowTitle}>query.sql</span>
            </div>
            <pre className={styles.code}>{`SELECT 
  e.name,
  d.department_name,
  SUM(s.amount) AS total_salary
FROM employees e
JOIN departments d 
  ON e.dept_id = d.id
JOIN salaries s 
  ON e.id = s.emp_id
WHERE d.region = 'APAC'
GROUP BY e.name, d.department_name
HAVING total_salary > 80000
ORDER BY total_salary DESC;`}</pre>
            <div className={styles.resultPreview}>
              <div className={styles.resultRow}>
                <span className={styles.resultCell}>Aisha Kumar</span>
                <span className={styles.resultCell}>Engineering</span>
                <span className={styles.resultCellAccent}>$124,500</span>
              </div>
              <div className={styles.resultRow}>
                <span className={styles.resultCell}>Ravi Nair</span>
                <span className={styles.resultCell}>Data Science</span>
                <span className={styles.resultCellAccent}>$98,200</span>
              </div>
              <div className={styles.resultRow}>
                <span className={styles.resultCell}>Priya Shah</span>
                <span className={styles.resultCell}>Analytics</span>
                <span className={styles.resultCellAccent}>$87,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className={styles.sectionHeader}>
          <h2>Everything you need to go from zero to SQL hero</h2>
          <p>
            A complete learning environment designed by engineers who've been
            through the interviews.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {features.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerInner}>
          <h2>Ready to query smarter?</h2>
          <p>
            Join thousands of developers who've leveled up their SQL game with
            CipherSQLStudio.
          </p>
          <button
            className={styles.ctaPrimary}
            onClick={() => navigate("/home")}
          >
            Browse Challenges →
          </button>
        </div>
      </section>
    </div>
  );
}
