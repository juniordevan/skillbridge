import React from 'react';

export function Logo({ className = "h-20" }: { className?: string }) {
  return (
    <img 
      src="/pngskill.png" 
      alt="SkillBridge Logo" 
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
}
