export default function Portfolio() {
  return (
    <section id="portfolio">
      <div className="container">
        <div className="portfolio-header reveal">
          <div className="section-kicker">Portfolio</div>
          <h2 className="section-title">Past client work</h2>
          <p className="section-sub">Real businesses, real results. Here&apos;s what we&apos;ve built.</p>
        </div>
        <div className="portfolio-grid">
          <div className="p-card reveal">
            <div className="p-screen">
              <img src="/images/bruleewebpage.png" alt="Brulee website screenshot" />
            </div>
            <div className="p-body">
              <div className="p-tag">Restaurant · Café</div>
              <h3>Brulee</h3>
              <p>Elegant dining experience with a modern twist in Bahrain.</p>
              <a href="https://brulee-liard.vercel.app" target="_blank" rel="noopener" className="btn-sm">
                View Site &nbsp;→
              </a>
            </div>
          </div>
          <div className="p-card reveal">
            <div className="p-screen">
              <img src="/images/shahnamehwebpage.png" alt="Shahnameh website screenshot" />
            </div>
            <div className="p-body">
              <div className="p-tag">Persian Restaurant</div>
              <h3>Shahnameh</h3>
              <p>Persian restaurant serving authentic cuisine in Bahrain.</p>
              <a href="https://shahnameh-beta.vercel.app" target="_blank" rel="noopener" className="btn-sm">
                View Site &nbsp;→
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
