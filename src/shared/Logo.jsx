import { Building2 } from 'lucide-react';

export default function Logo({ size = 40, inverted = false }) {
  return (
    <div className={`logo ${inverted ? 'inverted' : ''}`} style={{ width: size, height: size, borderRadius: size * 0.28 }}>
      <Building2 size={size * 0.52} strokeWidth={2.2} />
    </div>
  );
}
