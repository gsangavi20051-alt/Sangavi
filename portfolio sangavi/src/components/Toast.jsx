import { Info, X } from 'lucide-react';
import './Toast.css';

export default function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <Info size={18} className="toast-banner__icon" />
      <span>{message}</span>
      <button
        type="button"
        className="toast-banner__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}
