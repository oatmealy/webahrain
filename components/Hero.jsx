export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-mesh" id="hero-mesh"></div>
      <div className="hero-content" id="hero-content">
        <div className="hero-eyebrow">✦&thinsp; WEB DESIGN STUDIO &nbsp;·&nbsp; BAHRAIN</div>
        <h1>
          <span className="hl hl-1">
            Websites that <span className="glitch-word" id="glitch-word">work</span>
          </span>
          <br />
          <span className="hl hl-2">for your business.</span>
        </h1>
        <p className="hero-sub">
          WEBahrain — web design studio based in Bahrain.<br />
          Clean, fast, and built to convert.
        </p>
        <div className="btn-row">
          <a href="#portfolio" className="btn btn-primary">See Our Work &nbsp;→</a>
          <a href="#pricing" className="btn btn-ghost">View Pricing</a>
        </div>
      </div>
      <div className="hero-clients">Trusted by Bahrain businesses</div>
      <div className="marquee-wrap">
        <div className="marquee-track">
          <span>
            WEB DESIGN <span className="dot">·</span> BAHRAIN <span className="dot">·</span>{' '}
            RESTAURANTS <span className="dot">·</span> CAFÉS <span className="dot">·</span>{' '}
            BRANDS <span className="dot">·</span> FAST DELIVERY <span className="dot">·</span>
            &nbsp;&nbsp;&nbsp;
          </span>
          <span>
            WEB DESIGN <span className="dot">·</span> BAHRAIN <span className="dot">·</span>{' '}
            RESTAURANTS <span className="dot">·</span> CAFÉS <span className="dot">·</span>{' '}
            BRANDS <span className="dot">·</span> FAST DELIVERY <span className="dot">·</span>
            &nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>
    </section>
  )
}
