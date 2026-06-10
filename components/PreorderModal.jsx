'use client'
import { useState, useEffect, useRef } from 'react'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://csjvnbwgwcdfwirofxtz.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzanZuYndnd2NkZndpcm9meHR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTQ1MzMsImV4cCI6MjA5NjQ5MDUzM30.Oz2C5inoPP0KvSf15bMJq4WncxYvfMld1Ug23NOhaDA'

const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

const REQUIRED_FIELDS = {
  'fg-full-name': 'full-name',
  'fg-business-name': 'business-name',
  'fg-phone': 'phone',
  'fg-website-type': 'website-type',
}

export default function PreorderModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [successName, setSuccessName] = useState('there')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [intentError, setIntentError] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [intentChecked, setIntentChecked] = useState(false)

  const fullNameRef = useRef(null)
  const businessNameRef = useRef(null)
  const phoneRef = useRef(null)
  const websiteTypeRef = useRef(null)
  const messageRef = useRef(null)

  useEffect(() => {
    function handleOpen() {
      setIsOpen(true)
      document.body.style.overflow = 'hidden'
    }
    window.addEventListener('open-preorder-modal', handleOpen)
    return () => window.removeEventListener('open-preorder-modal', handleOpen)
  }, [])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') closeModal()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen])

  function closeModal() {
    setIsOpen(false)
    document.body.style.overflow = ''
  }

  function resetForm() {
    setIsSuccess(false)
    setFieldErrors({})
    setIntentError(false)
    setSubmitError(false)
    setIntentChecked(false)
    setIsSubmitting(false)
    if (fullNameRef.current) fullNameRef.current.value = ''
    if (businessNameRef.current) businessNameRef.current.value = ''
    if (phoneRef.current) phoneRef.current.value = ''
    if (websiteTypeRef.current) websiteTypeRef.current.value = ''
    if (messageRef.current) messageRef.current.value = ''
  }

  function handleClose() {
    closeModal()
    setTimeout(resetForm, 400)
  }

  function validate() {
    const errors = {}
    if (!fullNameRef.current?.value.trim()) errors['fg-full-name'] = true
    if (!businessNameRef.current?.value.trim()) errors['fg-business-name'] = true
    if (!phoneRef.current?.value.trim()) errors['fg-phone'] = true
    if (!websiteTypeRef.current?.value) errors['fg-website-type'] = true
    setFieldErrors(errors)
    const noIntent = !intentChecked
    setIntentError(noIntent)
    return Object.keys(errors).length === 0 && !noIntent
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitError(false)
    if (!validate()) return

    setIsSubmitting(true)
    const name = fullNameRef.current.value.trim()
    const payload = {
      full_name: name,
      business_name: businessNameRef.current.value.trim(),
      phone: phoneRef.current.value.trim(),
      website_type: websiteTypeRef.current.value,
      message: messageRef.current.value.trim() || null,
    }

    const { error } = await db.from('preorders').insert([payload])

    if (error) {
      setIsSubmitting(false)
      setSubmitError(true)
    } else {
      setSuccessName(name.split(' ')[0] || 'there')
      setIsSuccess(true)
    }
  }

  return (
    <>
      {/* FAB */}
      <button
        className="preorder-fab"
        onClick={() => setIsOpen(true)}
        style={isOpen ? { opacity: 0, pointerEvents: 'none' } : {}}
      >
        <span className="fab-dot"></span>
        Pre-order Now
      </button>

      {/* Modal */}
      <div
        className={`preorder-modal${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Pre-order form"
      >
        <div className="modal-backdrop" onClick={handleClose}></div>
        <div className="modal-panel">
          <div className="modal-drag-handle"></div>
          <button className="modal-close" onClick={handleClose} aria-label="Close">✕</button>

          {/* Form view */}
          {!isSuccess && (
            <div id="modal-form-view">
              <div className="modal-kicker">Pre-order</div>
              <h2 className="modal-title">Reserve Your Spot</h2>
              <p className="modal-sub">
                Lock in your slot before it&apos;s gone. We take on limited projects each month.
              </p>
              <div className="modal-trust">
                <span>No upfront payment</span>
                <span>24h response</span>
                <span>Limited slots</span>
              </div>

              <form className="preorder-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`form-group${fieldErrors['fg-full-name'] ? ' error' : ''}`}>
                    <label htmlFor="full-name">Full Name</label>
                    <input
                      type="text"
                      id="full-name"
                      ref={fullNameRef}
                      placeholder="Your full name"
                      autoComplete="name"
                      onChange={() => setFieldErrors(p => ({ ...p, 'fg-full-name': false }))}
                    />
                  </div>
                  <div className={`form-group${fieldErrors['fg-business-name'] ? ' error' : ''}`}>
                    <label htmlFor="business-name">Business Name</label>
                    <input
                      type="text"
                      id="business-name"
                      ref={businessNameRef}
                      placeholder="Your business name"
                      autoComplete="organization"
                      onChange={() => setFieldErrors(p => ({ ...p, 'fg-business-name': false }))}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className={`form-group${fieldErrors['fg-phone'] ? ' error' : ''}`}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      ref={phoneRef}
                      placeholder="+973 XXXX XXXX"
                      autoComplete="tel"
                      onChange={() => setFieldErrors(p => ({ ...p, 'fg-phone': false }))}
                    />
                  </div>
                  <div className={`form-group${fieldErrors['fg-website-type'] ? ' error' : ''}`}>
                    <label htmlFor="website-type">Website Type</label>
                    <select
                      id="website-type"
                      ref={websiteTypeRef}
                      defaultValue=""
                      onChange={() => setFieldErrors(p => ({ ...p, 'fg-website-type': false }))}
                    >
                      <option value="" disabled>Select type…</option>
                      <option value="Restaurant/Café">Restaurant / Café</option>
                      <option value="Retail Shop">Retail Shop</option>
                      <option value="Personal Brand">Personal Brand</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">
                    Message{' '}
                    <span style={{ color: '#444', fontWeight: 400, textTransform: 'none', fontSize: '.75rem' }}>
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="message"
                    ref={messageRef}
                    placeholder="Anything else we should know?"
                  />
                </div>

                {/* Intent checkbox */}
                <label className={`intent-check${intentError ? ' error' : ''}`}>
                  <input
                    type="checkbox"
                    checked={intentChecked}
                    onChange={e => { setIntentChecked(e.target.checked); setIntentError(false) }}
                  />
                  <span className="intent-box"></span>
                  <span className="intent-label">I&apos;m ready to build a website — not just browsing</span>
                </label>

                {submitError && (
                  <div className="form-error-msg visible">
                    Something went wrong. Please call us at <strong>+973 33559777</strong>
                  </div>
                )}

                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending…' : 'Reserve My Spot →'}
                </button>
              </form>
            </div>
          )}

          {/* Success view */}
          {isSuccess && (
            <div className="modal-success show">
              <div className="success-ring">
                <span className="success-check">✓</span>
              </div>
              <h2 className="success-title">You&apos;re confirmed!</h2>
              <p className="success-sub">
                Hey <span className="success-name">{successName}</span>, your spot is reserved.
                <br />
                We&apos;ll reach out within 24 hours to discuss your website.
              </p>
              <div className="success-ref">
                <strong>What happens next:</strong><br />
                1. We review your request<br />
                2. We call or WhatsApp you within 24h<br />
                3. We get started on your website
              </div>
              <button className="btn-success-close" onClick={handleClose}>
                Got it — close
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
