import styles from "./AboutPage.module.scss";
import { useNavigate } from "react-router-dom";

const team = [
  {
    name: "Aryan Mehta",
    role: "Founder & Lead Engineer",
    avatar: "AM",
    bio: "Ex-Amazon SDE with a passion for making data engineering approachable. Built CipherSQLStudio after bombing an SQL interview question he definitely should have known.",
  },
  {
    name: "Sneha Iyer",
    role: "Curriculum Designer",
    avatar: "SI",
    bio: "Data Analyst at a fintech startup turned educator. Designs every challenge to mirror real interview questions from top companies.",
  },
  {
    name: "Marcus Chen",
    role: "Backend & Infrastructure",
    avatar: "MC",
    bio: "PostgreSQL power user who's obsessed with query optimization. Keeps the sandbox databases fast, isolated, and always ready for your next DROP TABLE mistake.",
  },
];

const faqs = [
  {
    q: "Is CipherSQLStudio free?",
    a: "Our core challenge library is completely free. We may introduce premium features like personalized learning paths and advanced analytics in the future.",
  },
  {
    q: "Which SQL dialect do you support?",
    a: "All queries run on PostgreSQL. We chose it for its robustness, advanced features, and prevalence in both industry and academia.",
  },
  {
    q: "Can I use this to prep for interviews?",
    a: "Absolutely — that's why we built it. Every challenge is modeled on real SQL interview questions asked at companies like Google, Amazon, Stripe, and more.",
  },
  {
    q: "Is my query data stored?",
    a: "We store your scores and attempted queries (when logged in) so you can resume progress. Sandbox databases are ephemeral and reset regularly.",
  },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.glow} />
        <div className={styles.heroInner}>
          <div className={styles.badge}>
            🛠️ Built by developers, for developers
          </div>
          <h1>About CipherSQLStudio</h1>
          <p>
            We're on a mission to make SQL mastery accessible, practical, and
            actually fun. No dry textbooks. No passive videos. Just you, a live
            database, and the satisfaction of a query that finally works.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className={styles.section}>
        <div className={styles.storyGrid}>
          <div>
            <h2>Our Story</h2>
            <p>
              CipherSQLStudio was born out of frustration. After too many
              developers failed SQL rounds in technical interviews — not because
              they couldn't code, but because they never practiced writing
              queries against real data — we decided to build the platform we
              wished existed.
            </p>
            <p>
              The name "Cipher" reflects our belief that SQL is a kind of code:
              a language that unlocks the patterns hidden inside data. Once you
              crack it, you see the world differently.
            </p>
            <p>
              Today, CipherSQLStudio is used by developers, analysts, and
              computer science students who want to go beyond theory and get
              their hands dirty with real queries.
            </p>
          </div>
          <div className={styles.storyVisual}>
            <div className={styles.terminalCard}>
              <div className={styles.terminalBar}>
                <span
                  className={styles.dot}
                  style={{ background: "#ef4444" }}
                />
                <span
                  className={styles.dot}
                  style={{ background: "#f59e0b" }}
                />
                <span
                  className={styles.dot}
                  style={{ background: "#10b981" }}
                />
              </div>
              <pre className={styles.terminalCode}>{`cipher_sql=# \\dt
         List of relations
 Schema |   Name    | Type  
--------+-----------+-------
 public | employees | table 
 public | orders    | table
 public | products  | table

cipher_sql=# SELECT COUNT(*) 
  FROM employees 
  WHERE score > 90;

 count 
-------
  2847
(1 row)`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection}>
        <h2 className={styles.centeredH2}>Meet the Team</h2>
        <div className={styles.teamGrid}>
          {team.map((member) => (
            <div key={member.name} className={styles.teamCard}>
              <div className={styles.avatar}>{member.avatar}</div>
              <div className={styles.memberName}>{member.name}</div>
              <div className={styles.memberRole}>{member.role}</div>
              <p className={styles.memberBio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.centeredH2}>Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <div key={faq.q} className={styles.faqItem}>
              <div className={styles.faqQ}>{faq.q}</div>
              <div className={styles.faqA}>{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2>Start Your SQL Journey</h2>
        <p>It begins with a single SELECT.</p>
        <button className={styles.ctaBtn} onClick={() => navigate("/home")}>
          Browse Challenges →
        </button>
      </section>
    </div>
  );
}
