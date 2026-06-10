export default function Stats() {
  return (
    <section id="stats">
      <div className="container">
        <div className="stats-grid">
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
