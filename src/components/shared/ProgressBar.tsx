import { cn } from '@/lib/utils';

interface ProgressBarProps {
  progress: number;
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function ProgressBar({ 
  progress, 
  className, 
  showLabel = false, 
  size = 'md',
  animated = true 
}: ProgressBarProps) {
  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between mb-1.5 text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-foreground">{progress}%</span>
        </div>
      )}
      <div className={cn(
        'w-full bg-muted rounded-full overflow-hidden',
        heights[size]
      )}>
        <div
          className={cn(
            'h-full gradient-progress rounded-full transition-all duration-700 ease-out',
            animated && 'relative overflow-hidden'
          )}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        >
          {animated && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" 
                 style={{ 
                   animation: 'shimmer 2s infinite',
                   background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                   transform: 'translateX(-100%)',
                 }} 
            />
          )}
        </div>
      </div>
    </div>
  );
}
