import { useState } from 'react';
import { logIn, signUp } from '../utils/storage';

const BENEFITS = [
  ['Answers appear as they are written', 'Replies stream in live, with formatted text and copyable code.'],
  ['Looks things up for you', 'Wikipedia, current weather and time are available in every mode.'],
  ['Three modes', 'General, Creative or Coding. Switch whenever the task changes.'],
  ['Your chats stay yours', 'Each account has its own history, saved in this browser.'],
];

export default function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [form, setForm] = useState({ identifier: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const isLogin = mode === 'login';
  const change = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const switchMode = (next) => {
    setMode(next);
    setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    const result = isLogin
      ? logIn({ identifier: form.identifier, password: form.password })
      : signUp(form);

    if (!result.ok) return setError(result.error);
    onSuccess(result.user);
  };

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="auth" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="auth-form-side">
          <div className="auth-head">
            <h2>{isLogin ? 'Log in' : 'Create your account'}</h2>
            <button className="icon-btn" onClick={onClose} aria-label="Close">×</button>
          </div>

          <form onSubmit={submit}>
            {isLogin ? (
              <label>
                Username or email
                <input value={form.identifier} onChange={change('identifier')} autoFocus required />
              </label>
            ) : (
              <>
                <label>
                  Username
                  <input value={form.username} onChange={change('username')} autoFocus required />
                </label>
                <label>
                  Email
                  <input type="email" value={form.email} onChange={change('email')} required />
                </label>
              </>
            )}
            <label>
              Password
              <input type="password" value={form.password} onChange={change('password')} required />
            </label>

            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="btn-primary" type="submit">{isLogin ? 'Log in' : 'Sign up'}</button>
          </form>

          <p className="auth-switch">
            {isLogin ? 'If new here, ' : 'Already registered? '}
            <button className="link" onClick={() => switchMode(isLogin ? 'signup' : 'login')}>
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>

        <div className="auth-info-side">
          <h3>A study assistant that checks its facts</h3>
          <dl>
            {BENEFITS.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
