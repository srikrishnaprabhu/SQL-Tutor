
import './App.css'

const features = [
  {
    icon: '▣',
    title: 'Learn SQL',
    description:
      'Structured lessons from SQL fundamentals to advanced queries.',
  },
  {
    icon: '</>',
    title: 'Practice SQL',
    description:
      'Build confidence through hands-on SQL exercises.',
  },
  {
    icon: '◴',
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
  },
  {
    number: 'Module 2',
    title: 'Intermediate SQL',
    description:
      'Joins, aggregate functions, subqueries and grouping.',
    theme: 'purple',
  },
  {
    number: 'Module 3',
    title: 'SQL Server Performance Tuning',
    description:
      'Execution plans, indexing and query optimization.',
    theme: 'cyan',
  },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">▤</span>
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
              <div className="feature-icon">{feature.icon}</div>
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
                
                <div className="module-icon">▤</div>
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
        <span>SQL Tutor</span>
        <p>Learn SQL. Practice SQL. Build your skills.</p>
      </footer>
    </div>
  )
}

export default App
