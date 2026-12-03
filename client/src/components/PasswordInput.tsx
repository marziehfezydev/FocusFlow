import { useState, type InputHTMLAttributes } from 'react';

/** Password field with an eye button to show or hide what is typed. */
export function PasswordInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'>) {
  const [show, setShow] = useState(false);
  const label = show ? 'Hide password' : 'Show password';
  return (
    <span className="relative block">
      <input {...props} className="mc-input !pr-12 normal-case" type={show ? 'text' : 'password'} autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <button
        type="button" onClick={() => setShow((v) => !v)} aria-label={label} title={label} aria-pressed={show}
        className="absolute inset-y-0 right-1 my-auto grid h-9 w-9 place-items-center rounded text-ink-soft hover:bg-peach hover:text-ink"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {!show && <path d="M4 20 20 4" />}
        </svg>
      </button>
    </span>
  );
}
