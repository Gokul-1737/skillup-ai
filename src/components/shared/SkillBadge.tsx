import { Check, Clock, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  name: string;
  status?: 'learned' | 'in-progress' | 'to-learn';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
  onClick?: () => void;
}

export function SkillBadge({ 
  name, 
  status = 'to-learn', 
  size = 'md', 
  showIcon = true,
  className,
  onClick 
}: SkillBadgeProps) {
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const statusStyles = {
    learned: 'bg-skillup-green-light text-skillup-green-dark border-skillup-green/30',
    'in-progress': 'bg-skillup-blue-light text-skillup-blue-dark border-skillup-blue/30',
    'to-learn': 'bg-muted text-muted-foreground border-border',
  };

  const icons = {
    learned: <Check size={14} />,
    'in-progress': <Clock size={14} />,
    'to-learn': <BookOpen size={14} />,
  };

  return (
    <span
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium transition-all duration-200',
        sizes[size],
        statusStyles[status],
        onClick && 'cursor-pointer hover:scale-105 hover:shadow-md',
        className
      )}
    >
      {showIcon && icons[status]}
      {name}
    </span>
  );
}
