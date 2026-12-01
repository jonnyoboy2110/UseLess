import {
  ArrowRight, BrainCircuit, Briefcase, Building2, Cloud, Compass, CreditCard, Cpu, Factory, Flame,
  GitBranch, HeartPulse, HelpCircle, Image as ImageIcon, KeyRound, Landmark, Layers, LifeBuoy,
  Minimize2, RefreshCw, ShieldCheck, ShoppingBag, Trash2, Users, Workflow, Circle,
} from 'lucide-react';

// Data files reference icons by name; add new icons to this map when needed.
const ICONS = {
  ArrowRight, BrainCircuit, Briefcase, Building2, Cloud, Compass, CreditCard, Cpu, Factory, Flame,
  GitBranch, HeartPulse, HelpCircle, Image: ImageIcon, KeyRound, Landmark, Layers, LifeBuoy,
  Minimize2, RefreshCw, ShieldCheck, ShoppingBag, Trash2, Users, Workflow,
};

export default function Icon({ name, size = 24, ...rest }) {
  const Cmp = ICONS[name] || Circle;
  return <Cmp size={size} aria-hidden="true" {...rest} />;
}
