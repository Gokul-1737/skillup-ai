import { Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 20, text: 'text-lg' },
    md: { icon: 28, text: 'text-2xl' },
    lg: { icon: 40, text: 'text-4xl' },
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="absolute inset-0 gradient-bg rounded-xl blur-lg opacity-50 animate-pulse-slow" />
        <div className="relative gradient-bg p-2 rounded-xl">
          <Sparkles size={sizes[size].icon} className="text-primary-foreground" />
        </div>
      </div>
      {showText && (
        <span className={`font-display font-bold gradient-text ${sizes[size].text}`}>
          SkillUp AI
        </span>
      )}
    </div>
  );
}
