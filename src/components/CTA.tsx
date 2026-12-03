import { MapPin } from 'lucide-react';

interface CTAProps {
  label: string;
  onClick: () => void;
}

export function CTA({ label, onClick }: CTAProps) {
  return (
    <button type="button" className="btn-primary" onClick={onClick}>
      <MapPin size={17} />
      <span>{label}</span>
    </button>
  );
}
