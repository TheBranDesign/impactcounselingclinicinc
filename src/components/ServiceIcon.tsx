import {
  Brain,
  HeartHandshake,
  Home,
  Pill,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import type { ServiceItem } from '../data/clinicData';

const ICON_MAP = {
  Brain,
  Sparkles,
  ShieldAlert,
  UserCheck,
  Home,
  HeartHandshake,
  Pill,
  Users,
} as const;

export function ServiceIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
