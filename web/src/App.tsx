
import './App.css'


type IconName =
  | 'book'
  | 'code'
  | 'gauge'
  | 'database'
  | 'network'
  | 'chart'

function FeatureIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    book: (
      <>
        <path d="M12 7v14" />
        <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v18H5.5A2.5 2.5 0 0 0 3 23z" />
        <path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v18h6.5a2.5 2.5 0 0 1 2.5 2z" />
      </>
    ),
    code: (
      <>
        <path d="m8 6-6 6 6 6" />
        <path d="m16 6 6 6-6 6" />
        <path d="m14 3-4 18" />
      </>
    ),
    gauge: (
      <>
        <path d="M3 18a9 9 0 1 1 18 0" />
        <path d="M12 13l5-5" />
        <path d="M3 18h18" />
        <circle cx="12" cy="13" r="1" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    network: (
      <>
        <circle cx="12" cy="5" r="3" />
        <circle cx="5" cy="19" r="3" />
        <circle cx="19" cy="19" r="3" />
        <path d="m10.5 7.5-4 8.5M13.5 7.5l4 8.5M8 19h8" />
      </>
    ),
    chart: (
      <>
        <path d="M3 21V4" />
        <path d="M3 21h18" />
        <path d="M7 17v-5h4v5" />
        <path d="M14 17V8h4v9" />
        <path d="m7 9 5-4 3 1 4-4" />
        <path d="M16 2h3v3" />
      </>
    ),
  }

  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}


const features = [
  {
    icon: 'book',
    title: 'Learn SQL',
    description:
      'Structured lessons from SQL fundamentals to advanced queries.',
  },
  {
    icon: 'code',
    title: 'Practice SQL',
    description:
      'Build confidence through hands-on SQL exercises.',
  },
  {
    icon: 'gauge',
    title: 'Performance Tuning',
    description:
      'Explore SQL Server query optimization concepts.',
  },
]

const modules = [
  {
    number: 'Module 1',
    title: 'SQL Fundamentals',
    description:
      'Introduction, data types, SELECT, filtering and sorting.',
    theme: 'blue',
    icon: 'database',
  },
  {
    number: 'Module 2',
    title: 'Intermediate SQL',
    description:
      'Joins, aggregate functions, subqueries and grouping.',
    theme: 'purple',
    icon: 'network',
  },
  {
    number: 'Module 3',
    title: 'SQL Server Performance Tuning',
    description:
      'Execution plans, indexing and query optimization.',
    theme: 'cyan',
    icon: 'chart',
  },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">
            <FeatureIcon name="database" />
          </span>
          <span>SQL <strong>Tutor</strong></span>
        </a>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#modules">Learn SQL</a>
          <a href="#practice">Practice</a>
          <a href="#about">About</a>
        </nav>

        <a href="#login" className="login-button">Login</a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow"></div>

          <h1>
            Master <span>SQL.</span> Build Your Skills.
          </h1>

          <p>
            Learn SQL through structured lessons, practical examples,
            and interactive challenges based on Microsoft SQL Server.
          </p>

          <a href="#modules" className="primary-button">
            Start Learning <span>→</span>
          </a>
        </section>

        <section className="features" id="about">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">
                <FeatureIcon name={feature.icon as IconName} />
              </div>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="modules" id="modules">
          <div className="section-heading">
            <h2>
              Explore Our <span>Learning Modules</span>
            </h2>
            <p>
              Follow a structured learning path and build your SQL
              skills step by step.
            </p>
          </div>

          <div className="module-grid">
            {modules.map((module) => (
              <article
                className={`module-card ${module.theme}`}
                key={module.number}
              >

                <div className="module-icon">
                  <FeatureIcon name={module.icon as IconName} />
                </div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <a href="#lesson" className="module-button">
                  Start Module <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" id="practice">
        <div className="footer-content">
          <h3>SQL Tutor</h3>

          <p>
            Learn SQL through structured lessons and practical exercises
            based on Microsoft SQL Server.
          </p>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-links">
          <h4>Quick Links</h4>

          <nav>
            <a href="#">Home</a>
            <a href="#modules">Learn SQL</a>
            <a href="#practice">Practice</a>
            <a href="#about">About</a>
          </nav>
        </div>

        <div className="footer-divider"></div>

        <p className="copyright">
          © 2026 SQL Tutor. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
