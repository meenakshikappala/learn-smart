import React from 'react';
import {
  Atom,
  Bot,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Monitor,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { SubjectKey } from '../types/portal';

interface SubjectIconProps {
  subjectKey: SubjectKey;
  color: string;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({ subjectKey, color }) => {
  const iconProps = { className: 'w-7 h-7', style: { color }, 'aria-hidden': true as const };

  switch (subjectKey) {
    case 'python':
      return <Terminal {...iconProps} />;
    case 'java':
      return <Cpu {...iconProps} />;
    case 'c':
      return <Code2 {...iconProps} />;
    case 'dbms':
      return <Database {...iconProps} />;
    case 'html':
      return <FileCode2 {...iconProps} />;
    case 'os':
      return <Monitor {...iconProps} />;
    case 'ds':
      return <GitBranch {...iconProps} />;
    case 'css':
      return <Palette {...iconProps} />;
    case 'javascript':
      return <Layers {...iconProps} />;
    case 'react':
      return <Atom {...iconProps} />;
    case 'nodejs':
      return <Server {...iconProps} />;
    case 'networks':
      return <Network {...iconProps} />;
    case 'ai':
      return <Bot {...iconProps} />;
    case 'ml':
      return <Brain {...iconProps} />;
    case 'cybersecurity':
      return <ShieldCheck {...iconProps} />;
    case 'cloud':
      return <Cloud {...iconProps} />;
    default:
      return <Code2 {...iconProps} />;
  }
};
