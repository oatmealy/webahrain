export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="reveal">
          <div className="section-kicker">What we do</div>
          <h2 className="section-title">Built for Bahrain businesses</h2>
          <p className="section-sub">
            From restaurants to retail — we design and build websites that look great, load fast,
            and turn visitors into customers.
          </p>
        </div>
        <div className="stats-grid" style={{ marginTop: '2.5rem' }}>
          <div className="stat-item reveal">
            <div className="stat-number-row">
              <span className="stat-num" data-target="10">0</span>
              <span className="stat-suffix">+</span>
            </div>
            <p className="stat-label">Projects Delivered</p>
          </div>
          <div className="stat-item reveal delay-1">
            <div className="stat-number-row">
              <span className="stat-num" data-target="3">0</span>
            </div>
            <p className="stat-label">Day Avg Turnaround</p>
          </div>
          <div className="stat-item reveal delay-2">
            <div className="stat-number-row">
              <span className="stat-num" data-target="100">0</span>
              <span className="stat-suffix">%</span>
            </div>
            <p className="stat-label">Client Retention</p>
          </div>
        </div>
      </div>
    </section>
  )
}
