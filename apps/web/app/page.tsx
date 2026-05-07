export default function HomePage() {
  return (
    <main className="hero">
      <section className="grid">
        <span className="pill">Backend-first scaffold</span>
        <div>
          <h1>Affiliate Ops Platform</h1>
          <p className="muted">
            This admin app is intentionally thin in Phase 1. The real depth is in the NestJS API,
            Prisma domain model, auth flow, roles, and feature modules for creators, products, and
            campaigns.
          </p>
        </div>
        <div className="stats">
          <div className="stat">
            <strong>API docs</strong>
            <p className="muted">Swagger runs from the Nest app at `/api/docs`.</p>
          </div>
          <div className="stat">
            <strong>Core modules</strong>
            <p className="muted">Auth, creators, products, campaigns, audit logs, and Prisma.</p>
          </div>
          <div className="stat">
            <strong>Infrastructure</strong>
            <p className="muted">PostgreSQL and Redis are included through Docker Compose.</p>
          </div>
        </div>
      </section>

      <aside className="card">
        <h2>Phase 1 status</h2>
        <p className="muted">
          The frontend is scaffolded for future admin pages, but the backend is already structured
          around production-minded domain modules and DTO validation.
        </p>
        <a className="button" href="http://localhost:4000/api/docs">
          Open Swagger
        </a>
      </aside>
    </main>
  );
}
