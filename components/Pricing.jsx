'use client'

function openModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-preorder-modal'))
  }
}

export default function Pricing() {
  return (
    <section id="pricing">
      <div className="container">
        <div className="pricing-header reveal">
          <div className="section-kicker">Pricing</div>
          <h2 className="section-title">Simple, transparent pricing</h2>
          <p className="section-sub">No hidden fees. No lock-ins. Just great websites.</p>
        </div>
        <div className="pricing-grid">
          {/* Basic Package */}
          <div className="pr-card reveal">
            <div className="pr-badge-row">
              <div className="pr-badge badge-std">Basic Package</div>
              <div className="pr-off-badge">50% off</div>
            </div>
            <div className="pr-divider"></div>
            <div className="pr-section-label">What&apos;s included</div>
            <ul className="feat-list">
              <li><span className="fi fi-g">✓</span> Custom designed website (up to 4 pages)</li>
              <li><span className="fi fi-g">✓</span> Mobile responsive design</li>
              <li><span className="fi fi-g">✓</span> Menu page (up to 2 branches)</li>
              <li><span className="fi fi-g">✓</span> About us &amp; contact page</li>
              <li><span className="fi fi-g">✓</span> Social media links</li>
              <li><span className="fi fi-g">✓</span> Google Maps embed</li>
              <li><span className="fi fi-g">✓</span> Basic photo gallery</li>
              <li><span className="fi fi-g">✓</span> Hosting setup support</li>
              <li><span className="fi fi-g">✓</span> 1 revision round</li>
            </ul>
            <div className="pr-divider"></div>
            <div className="pr-section-label">Monthly includes</div>
            <ul className="feat-list">
              <li><span className="fi fi-g">✓</span> Content updates (menu changes, hours)</li>
              <li><span className="fi fi-g">✓</span> Basic technical support</li>
            </ul>
            <button onClick={openModal} className="btn-std-dark pr-btn">Get Started &nbsp;→</button>
          </div>

          {/* Premium Package */}
          <div className="pr-card popular reveal">
            <div className="pr-badge-row">
              <div className="pr-badge badge-pop">Premium Package &nbsp;✦</div>
              <div className="pr-off-badge">50% off</div>
            </div>
            <div className="pr-divider"></div>
            <div className="pr-section-label">Everything in Regular, plus</div>
            <ul className="feat-list">
              <li><span className="fi fi-g">✓</span> Custom designed website (up to 6 pages)</li>
              <li><span className="fi fi-g">✓</span> Mobile responsive design</li>
              <li><span className="fi fi-g">✓</span> Full menu page (up to 2 branches)</li>
              <li><span className="fi fi-g">✓</span> About, contact, gallery pages</li>
              <li><span className="fi fi-g">✓</span> Social media links + WhatsApp button</li>
              <li><span className="fi fi-g">✓</span> Google Maps embed</li>
              <li><span className="fi fi-b">☆</span> Video or animated hero section</li>
              <li><span className="fi fi-b">☆</span> Online reservation / order form</li>
              <li><span className="fi fi-b">☆</span> Instagram feed integration</li>
              <li><span className="fi fi-b">☆</span> SEO setup (Google-ready)</li>
              <li><span className="fi fi-b">☆</span> Speed &amp; performance optimized</li>
              <li><span className="fi fi-g">✓</span> 3 revision rounds</li>
            </ul>
            <div className="pr-divider"></div>
            <div className="pr-section-label">Monthly includes</div>
            <ul className="feat-list">
              <li><span className="fi fi-g">✓</span> Content updates (menu, photos, hours)</li>
              <li><span className="fi fi-g">✓</span> Priority technical support</li>
              <li><span className="fi fi-b">☆</span> 1 new section or feature per month</li>
            </ul>
            <button onClick={openModal} className="btn-blue-glow pr-btn">Get Started &nbsp;→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
