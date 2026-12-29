import {
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Layers,
  Leaf,
  Network,
  Palette,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
} from 'lucide-react';

/**
 * Clean icon mapper for skills and floating technology chips.
 * Uses crisp brand glyphs for core languages/frameworks and Lucide icons elsewhere.
 */
export default function TechIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <path d="M6 2v3" />
          <path d="M10 2v3" />
          <path d="M14 2v3" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3c-2.8 0-4.5 1-4.5 3v2h5v1H6.5C4.5 9 3 10.5 3 13s1.5 4 3.5 4H8v-2.5A2.5 2.5 0 0 1 10.5 12h4A2.5 2.5 0 0 0 17 9.5V6c0-2-1.7-3-5-3Z" />
          <path d="M12 21c2.8 0 4.5-1 4.5-3v-2h-5v-1h6c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.5A2.5 2.5 0 0 1 13.5 12h-4A2.5 2.5 0 0 0 7 14.5V18c0 2 1.7 3 5 3Z" />
          <circle cx="9.75" cy="5.75" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="14.25" cy="18.25" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'spring':
      return <Leaf className={className} aria-hidden="true" />;
    case 'django':
      return <Terminal className={className} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={className} aria-hidden="true" />;
    case 'sql':
      return <Database className={className} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'css':
      return <Palette className={className} aria-hidden="true" />;
    case 'mysql':
      return <Database className={className} aria-hidden="true" />;
    case 'mongodb':
      return <Layers className={className} aria-hidden="true" />;
    case 'aws':
      return <Cloud className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'cnn':
      return <Network className={className} aria-hidden="true" />;
    case 'deeplearning':
      return <Cpu className={className} aria-hidden="true" />;
    case 'langchain':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'dsa':
      return <Workflow className={className} aria-hidden="true" />;
    case 'oop':
      return <Code2 className={className} aria-hidden="true" />;
    case 'api':
      return <Webhook className={className} aria-hidden="true" />;
    case 'agile':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'testing':
      return <ShieldCheck className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
