export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-inner">
          <div className="about-visual reveal">
            <div className="about-card-wrap">
              <img src="/images/webahrainlogo.png" alt="WEBahrain logo" className="about-logo-img" />
            </div>
            <div className="stat-pill pill-tr"><strong>48h</strong>Avg. first draft</div>
            <div className="stat-pill pill-bl"><strong>100%</strong>Mobile-first</div>
            <div className="stat-pill pill-ml"><strong>🇧🇭</strong>Bahrain-based</div>
          </div>
          <div className="about-text reveal">
            <div className="section-kicker">About</div>
            <h2 className="section-title">Built for<br />Bahrain businesses</h2>
            <p className="section-sub">
              WEBahrain is a solo web design studio built for Bahrain businesses. Fast turnaround,
              clean design, no fluff.
            </p>
            <p className="section-sub">
              We work with restaurants, cafes, and local brands to create websites that are
              beautiful, easy to manage, and actually bring in customers.
            </p>
            <div className="chips">
              <span className="chip">Clean Design</span>
              <span className="chip">Fast Delivery</span>
              <span className="chip">Mobile-First</span>
              <span className="chip">Arabic-Friendly</span>
              <span className="chip">Local Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
