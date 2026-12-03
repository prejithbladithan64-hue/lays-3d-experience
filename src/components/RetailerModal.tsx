import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, MapPin } from 'lucide-react';

interface RetailerModalProps {
  open: boolean;
  onClose: () => void;
  flavorName: string;
}

export function RetailerModal({ open, onClose, flavorName }: RetailerModalProps) {
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanCity = city.trim();
    const cleanPin = pincode.trim();
    if (cleanCity.length < 2) {
      setError('Please enter a valid city name.');
      return;
    }
    if (cleanPin && !/^\d{6}$/.test(cleanPin)) {
      setError('Indian PIN code must be 6 digits (or leave blank).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="retailer-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(6, 5, 9, 0.8)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: 'min(480px, 100%)',
          padding: '1.5rem',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 id="retailer-modal-title" className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
            Find a Retailer
          </h3>
          <button
            type="button"
            className="btn-ghost"
            onClick={onClose}
            aria-label="Close retailer locator"
            style={{ padding: '0.4rem', minHeight: '36px' }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--fg-muted)', lineHeight: 1.55 }}>
          Looking for <strong style={{ color: 'var(--fg)' }}>{flavorName}</strong>. Live store inventory is not
          connected in this portfolio build; enter your city or PIN code to log a local retail check.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label htmlFor="locator-city" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                City / Town *
              </label>
              <input
                id="locator-city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Mumbai, Bengaluru, Delhi"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '0.65rem',
                  border: '1px solid var(--surface-border)',
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--fg)',
                }}
              />
            </div>

            <div>
              <label htmlFor="locator-pin" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                6-Digit PIN Code (Optional)
              </label>
              <input
                id="locator-pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="e.g. 400001"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '0.65rem',
                  border: '1px solid var(--surface-border)',
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--fg)',
                }}
              />
            </div>

            {error && (
              <p role="alert" style={{ margin: 0, fontSize: '0.8rem', color: '#fca5a5' }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary">
              <MapPin size={16} aria-hidden="true" />
              Check Participating Retailers
            </button>
          </form>
        ) : (
          <div
            style={{
              padding: '1rem',
              borderRadius: '0.85rem',
              background: 'rgba(52, 211, 153, 0.1)',
              border: '1px solid rgba(52, 211, 153, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#34d399', fontWeight: 700 }}>
              <CheckCircle2 size={18} />
              <span>Request Recorded for {city}{pincode ? ` (${pincode})` : ''}</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--fg-muted)', lineHeight: 1.5 }}>
              Available nationwide across major Indian supermarkets, kirana stores, and quick-commerce platforms.
              Connect a live PepsiCo / retailer API endpoint to return real-time shelf stock.
            </p>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              style={{ alignSelf: 'flex-start', marginTop: '0.35rem' }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
