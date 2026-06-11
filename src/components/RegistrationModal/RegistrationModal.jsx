import { useState, useEffect, useRef } from 'react';
import styles from './RegistrationModal.module.css';

const GAMES = ['Valorant', 'CS2', 'Dota 2', 'League of Legends', 'Fortnite', 'Street Fighter 6', 'Apex Legends', 'Rocket League', 'Other'];
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'];

const steps = ['Account', 'Profile', 'Preferences'];

export default function RegistrationModal({ onClose }) {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const overlayRef = useRef(null);

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    dob: '',
    game: '',
    region: '',
    teamName: '',
    agreeTerms: false,
    newsletter: true,
  });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const set = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [field]: val }));
    setErrors(err => ({ ...err, [field]: '' }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.username.trim() || form.username.length < 3) e.username = 'Username must be at least 3 characters';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
      if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    }
    if (step === 1) {
      if (!form.firstName.trim()) e.firstName = 'First name is required';
      if (!form.lastName.trim()) e.lastName = 'Last name is required';
      if (!form.dob) e.dob = 'Date of birth is required';
    }
    if (step === 2) {
      if (!form.game) e.game = 'Select your main game';
      if (!form.region) e.region = 'Select your region';
      if (!form.agreeTerms) e.agreeTerms = 'You must accept the Terms of Service';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validateStep()) setStep(s => s + 1); };
  const back = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;
    setSubmitted(true);
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (submitted) {
    return (
      <div className={styles.overlay} ref={overlayRef} onClick={handleOverlayClick}>
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Registration success">
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
          <div className={styles.success}>
            <div className={styles.successIcon}>🏆</div>
            <h2 className={styles.successTitle}>Welcome to NexusGG!</h2>
            <p className={styles.successText}>
              Your account for <strong style={{ color: 'var(--primary)' }}>@{form.username}</strong> has been created.
              Check your email at <strong>{form.email}</strong> to verify your account.
            </p>
            <div className={styles.successPerks}>
              <div className={styles.successPerk}>✅ Free tournament entry unlocked</div>
              <div className={styles.successPerk}>✅ Player profile created</div>
              <div className={styles.successPerk}>✅ Community access granted</div>
            </div>
            <button className={styles.successBtn} onClick={onClose}>Start Playing →</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay} ref={overlayRef} onClick={handleOverlayClick}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Registration form">
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>

        <div className={styles.modalLeft}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>⚡</span>
            <span className={styles.brandName}>NEXUS<span>GG</span></span>
          </div>
          <h2 className={styles.modalHeading}>Join the<br />Elite</h2>
          <p className={styles.modalSubtext}>
            Create your free account and start competing in world-class esports tournaments today.
          </p>
          <div className={styles.modalPerks}>
            {['Free to join', 'Real prize pools', '186 countries', 'Pro tournaments'].map((p, i) => (
              <div key={i} className={styles.modalPerk}>
                <span className={styles.perkCheck}>✓</span> {p}
              </div>
            ))}
          </div>
          <div className={styles.stepIndicators}>
            {steps.map((s, i) => (
              <div key={i} className={`${styles.stepInd} ${i === step ? styles.stepActive : ''} ${i < step ? styles.stepDone : ''}`}>
                <span className={styles.stepNum}>{i < step ? '✓' : i + 1}</span>
                <span className={styles.stepLabel}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.modalRight}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
          </div>

          <div className={styles.stepTitle}>
            <span className={styles.stepNum2}>Step {step + 1} of {steps.length}</span>
            <h3>{steps[step]}</h3>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {step === 0 && (
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label>Username <span className={styles.required}>*</span></label>
                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>@</span>
                    <input
                      type="text"
                      placeholder="Choose a username"
                      value={form.username}
                      onChange={set('username')}
                      className={errors.username ? styles.inputError : ''}
                      autoFocus
                    />
                  </div>
                  {errors.username && <span className={styles.error}>{errors.username}</span>}
                </div>

                <div className={styles.field}>
                  <label>Email Address <span className={styles.required}>*</span></label>
                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>✉</span>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set('email')}
                      className={errors.email ? styles.inputError : ''}
                    />
                  </div>
                  {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>

                <div className={styles.field}>
                  <label>Password <span className={styles.required}>*</span></label>
                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>🔒</span>
                    <input
                      type="password"
                      placeholder="Min 8 characters"
                      value={form.password}
                      onChange={set('password')}
                      className={errors.password ? styles.inputError : ''}
                    />
                  </div>
                  {errors.password && <span className={styles.error}>{errors.password}</span>}
                  {form.password && (
                    <div className={styles.passwordStrength}>
                      <div className={styles.strengthBar}>
                        <div
                          className={styles.strengthFill}
                          style={{
                            width: form.password.length < 6 ? '25%' : form.password.length < 10 ? '60%' : '100%',
                            background: form.password.length < 6 ? '#ff2d55' : form.password.length < 10 ? '#ffb400' : '#39ff14',
                          }}
                        />
                      </div>
                      <span style={{ color: form.password.length < 6 ? '#ff2d55' : form.password.length < 10 ? '#ffb400' : '#39ff14', fontSize: '0.7rem' }}>
                        {form.password.length < 6 ? 'Weak' : form.password.length < 10 ? 'Fair' : 'Strong'}
                      </span>
                    </div>
                  )}
                </div>

                <div className={styles.field}>
                  <label>Confirm Password <span className={styles.required}>*</span></label>
                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>🔒</span>
                    <input
                      type="password"
                      placeholder="Repeat password"
                      value={form.confirmPassword}
                      onChange={set('confirmPassword')}
                      className={errors.confirmPassword ? styles.inputError : ''}
                    />
                  </div>
                  {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword}</span>}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className={styles.fields}>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label>First Name <span className={styles.required}>*</span></label>
                    <input
                      type="text"
                      placeholder="First name"
                      value={form.firstName}
                      onChange={set('firstName')}
                      className={errors.firstName ? styles.inputError : ''}
                      autoFocus
                    />
                    {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
                  </div>
                  <div className={styles.field}>
                    <label>Last Name <span className={styles.required}>*</span></label>
                    <input
                      type="text"
                      placeholder="Last name"
                      value={form.lastName}
                      onChange={set('lastName')}
                      className={errors.lastName ? styles.inputError : ''}
                    />
                    {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Date of Birth <span className={styles.required}>*</span></label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={set('dob')}
                    className={errors.dob ? styles.inputError : ''}
                    max={new Date(new Date().setFullYear(new Date().getFullYear() - 13)).toISOString().split('T')[0]}
                  />
                  {errors.dob && <span className={styles.error}>{errors.dob}</span>}
                </div>

                <div className={styles.field}>
                  <label>Team Name <span className={styles.optional}>(optional)</span></label>
                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>🛡</span>
                    <input
                      type="text"
                      placeholder="Your team or clan name"
                      value={form.teamName}
                      onChange={set('teamName')}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label>Main Game <span className={styles.required}>*</span></label>
                  <select
                    value={form.game}
                    onChange={set('game')}
                    className={`${styles.select} ${errors.game ? styles.inputError : ''}`}
                    autoFocus
                  >
                    <option value="">Select your main game</option>
                    {GAMES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                  {errors.game && <span className={styles.error}>{errors.game}</span>}
                </div>

                <div className={styles.field}>
                  <label>Region <span className={styles.required}>*</span></label>
                  <select
                    value={form.region}
                    onChange={set('region')}
                    className={`${styles.select} ${errors.region ? styles.inputError : ''}`}
                  >
                    <option value="">Select your region</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.region && <span className={styles.error}>{errors.region}</span>}
                </div>

                <div className={styles.checkboxGroup}>
                  <label className={styles.checkbox}>
                    <input type="checkbox" checked={form.newsletter} onChange={set('newsletter')} />
                    <span className={styles.checkmark} />
                    <span>Send me tournament alerts and updates</span>
                  </label>

                  <label className={`${styles.checkbox} ${errors.agreeTerms ? styles.checkboxError : ''}`}>
                    <input type="checkbox" checked={form.agreeTerms} onChange={set('agreeTerms')} />
                    <span className={styles.checkmark} />
                    <span>
                      I agree to the{' '}
                      <a href="#" onClick={e => e.preventDefault()} className={styles.termsLink}>Terms of Service</a>
                      {' '}and{' '}
                      <a href="#" onClick={e => e.preventDefault()} className={styles.termsLink}>Privacy Policy</a>
                      {' '}<span className={styles.required}>*</span>
                    </span>
                  </label>
                  {errors.agreeTerms && <span className={styles.error}>{errors.agreeTerms}</span>}
                </div>
              </div>
            )}

            <div className={styles.formActions}>
              {step > 0 && (
                <button type="button" className={styles.backBtn} onClick={back}>
                  ← Back
                </button>
              )}
              {step < steps.length - 1 ? (
                <button type="button" className={styles.nextBtn} onClick={next}>
                  Continue →
                </button>
              ) : (
                <button type="submit" className={styles.submitBtn}>
                  Create Account 🚀
                </button>
              )}
            </div>

            {step === 0 && (
              <p className={styles.loginHint}>
                Already have an account?{' '}
                <a href="#" onClick={e => e.preventDefault()} className={styles.loginLink}>Sign In</a>
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
