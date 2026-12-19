import { Shield, Mail } from 'lucide-react';


export function ShieldEnvelope() {
  return (
    <div className="relative inline-flex items-center justify-center w-9 h-9">
      <Shield className="w-9 h-9 text-blue-500/70" fill="#2563EB" />
      <Mail className="w-5 h-5 absolute text-white" strokeWidth={2.5} />
    </div>
  );
}
