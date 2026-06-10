'use client'

function openModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-preorder-modal'))
  }
}

export default function Contact() {
  return (
    <section id="contact" style={{ background: '#0a0a0f', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>
          <div className="section-kicker">Get in touch</div>
          <h2 className="section-title">Ready to build<br />your website?</h2>
          <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
            Based in Bahrain. Fast response. No upfront payment.
          </p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button onClick={openModal} className="btn btn-primary">
              Pre-order Now &nbsp;→
            </button>
            <a href="https://wa.me/97333559777" target="_blank" rel="noopener" className="btn btn-ghost">
              WhatsApp Us
            </a>
          </div>
          <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '.75rem', alignItems: 'center' }}>
            <a href="tel:+97333559777" style={{ color: 'rgba(255,255,255,.44)', textDecoration: 'none', fontSize: '.95rem', transition: 'color .2s' }}>
              +973 33559777
            </a>
            <a href="mailto:webahrain.bh@gmail.com" style={{ color: 'rgba(255,255,255,.44)', textDecoration: 'none', fontSize: '.95rem', transition: 'color .2s' }}>
              webahrain.bh@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
