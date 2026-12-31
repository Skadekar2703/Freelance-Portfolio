import React from 'react';
import {
  Activity,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Radio,
  Rocket,
  Send,
  Server,
  Smartphone,
  Terminal,
  Webhook,
  Wrench,
  Zap,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'w-5 h-5' }) => {
  switch (iconKey) {
    case 'cpp':
      return <Cpu className={`${className} text-[#00599C]`} />;
    case 'java':
      return <FileCode2 className={`${className} text-[#F89820]`} />;
    case 'dart':
      return <Code2 className={`${className} text-[#0175C2]`} />;
    case 'python':
      return <Terminal className={`${className} text-[#3776AB]`} />;
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="#3178C6" strokeWidth="1.75" />
          <path d="M7.5 10.5h4.5m-2.25 0v6.5M14 15.8c.4.8 1.2 1.2 2.2 1.2 1.2 0 2-.6 2-1.6 0-1-.7-1.4-1.9-1.8l-.6-.2c-.9-.3-1.4-.7-1.4-1.4 0-.8.7-1.4 1.7-1.4.8 0 1.5.3 1.9.9" stroke="#3178C6" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
      return <Database className={`${className} text-[#38BDF8]`} />;
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" stroke="#E34F26" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-1.8" stroke="#E34F26" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" stroke="#1572B6" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M8 8h8l-.5 4H9.5m5.8 0l-.3 3.2-3 .8-3-.8-.2-1.5" stroke="#1572B6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="#F7DF1E" strokeWidth="1.75" />
          <path d="M10.5 10.5v4.8c0 1.1-.6 1.7-1.7 1.7-.7 0-1.3-.3-1.6-.8M14 15.8c.4.8 1.2 1.2 2.2 1.2 1.2 0 2-.6 2-1.6 0-1-.7-1.4-1.9-1.8l-.6-.2c-.9-.3-1.4-.7-1.4-1.4 0-.8.7-1.4 1.7-1.4.8 0 1.5.3 1.9.9" stroke="#F7DF1E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'vite':
      return <Zap className={`${className} text-[#BD34FE]`} />;
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 4h16l-8 8 8 8H4V4z" stroke="#A97BFF" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case 'compose':
      return <Layers className={`${className} text-[#4285F4]`} />;
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M14.5 3L5 12.5l3 3L20.5 3h-6zM14.5 11.5L9.5 16.5l5 5h6l-5-5 5-5h-6z" stroke="#54C5F8" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'android':
      return <Smartphone className={`${className} text-[#3DDC84]`} />;
    case 'gradle':
      return <Wrench className={`${className} text-[#02303A]`} />;
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" stroke="#5FA04E" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M9.5 14.5c0 1 .9 1.5 2.5 1.5s2.5-.6 2.5-1.6c0-1-.7-1.4-2.5-1.8-1.8-.4-2.5-.8-2.5-1.8 0-1 .9-1.6 2.5-1.6s2.3.5 2.4 1.3" stroke="#5FA04E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'express':
      return <Server className={`${className} text-zinc-200`} />;
    case 'php':
      return <Code2 className={`${className} text-[#777BB4]`} />;
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 7l4-2 4 2v6l4-2 4 2v4l-4 2-4-2-4 2-4-2V7z" stroke="#FF2D20" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'springboot':
      return <Zap className={`${className} text-[#6DB33F]`} />;
    case 'fastapi':
      return <Rocket className={`${className} text-[#009688]`} />;
    case 'api':
      return <Webhook className={`${className} text-[#39FF88]`} />;
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3c3.5 3.6 5 6.8 5 10.2 0 3-1.8 5.2-5 6.8-3.2-1.6-5-3.8-5-6.8C7 9.8 8.5 6.6 12 3z" stroke="#47A248" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M12 9v12" stroke="#47A248" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return <Database className={`${className} text-[#4479A1]`} />;
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13 3L5 14h6.5l-.5 7 8-11h-6.5L13 3z" stroke="#3ECF8E" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 17.5L8 4l4 5.5L16.5 6l2 11.5L12 21l-6.5-3.5z" stroke="#FFCA28" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case 'mvvm':
      return <Boxes className={`${className} text-[#39FF88]`} />;
    case 'coroutines':
      return <Zap className={`${className} text-[#A97BFF]`} />;
    case 'stateflow':
      return <Activity className={`${className} text-[#38BDF8]`} />;
    case 'livedata':
      return <Radio className={`${className} text-[#3DDC84]`} />;
    case 'retrofit':
      return <Webhook className={`${className} text-[#48B0F7]`} />;
    case 'room':
      return <HardDrive className={`${className} text-[#34D399]`} />;
    case 'jwt':
      return <KeyRound className={`${className} text-[#F472B6]`} />;
    case 'git':
      return <GitBranch className={`${className} text-[#F05032]`} />;
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
            stroke="#E4E4E7"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'androidstudio':
      return <Smartphone className={`${className} text-[#39FF88]`} />;
    case 'vscode':
      return <Terminal className={`${className} text-[#007ACC]`} />;
    case 'postman':
      return <Send className={`${className} text-[#FF6C37]`} />;
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 110-6zM12 3h3a3 3 0 110 6h-3V3zM9 9h3v6H9a3 3 0 110-6zM9 15h3v3a3 3 0 11-3-3z" stroke="#A259FF" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15" cy="12" r="3" stroke="#1ABCFE" strokeWidth="1.6" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4L21 19H3L12 4z" fill="#E4E4E7" />
        </svg>
      );
    case 'netlify':
      return <Cloud className={`${className} text-[#00C7B7]`} />;
    case 'hostinger':
      return <Server className={`${className} text-[#673DE6]`} />;
    case 'cpanel':
      return <Globe className={`${className} text-[#FF6C2C]`} />;
    case 'cloudinary':
      return <Cloud className={`${className} text-[#3448C5]`} />;
    case 'postgresql':
      return <Database className={`${className} text-[#336791]`} />;
    case 'firestore':
      return <Database className={`${className} text-[#FFCA28]`} />;
    case 'firebaseauth':
      return <KeyRound className={`${className} text-[#FFCA28]`} />;
    case 'firebasestorage':
      return <HardDrive className={`${className} text-[#FFCA28]`} />;
    case 'supabaseauth':
      return <KeyRound className={`${className} text-[#3ECF8E]`} />;
    case 'pharmacypos':
      return <Server className={`${className} text-[#39FF88]`} />;
    default:
      return <Globe className={`${className} text-[#39FF88]`} />;
  }
};
