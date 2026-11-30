import React from 'react';
import {
  User,
  GraduationCap,
  Sparkles,
  Briefcase,
  Target,
  Code2,
  UserCheck,
  Mic,
  AlertTriangle,
  Lightbulb,
  Eye,
  ClipboardCheck,
  Handshake,
  BookOpen,
  MessageSquare,
  CheckSquare,
} from 'lucide-react';

const ICON_MAP = {
  User,
  GraduationCap,
  Sparkles,
  Briefcase,
  Target,
  Code2,
  UserCheck,
  Mic,
  AlertTriangle,
  Lightbulb,
  Eye,
  ClipboardCheck,
  Handshake,
  BookOpen,
  MessageSquare,
  CheckSquare,
};

export default function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent className={className} />;
}
