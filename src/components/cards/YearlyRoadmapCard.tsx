import { Check } from 'lucide-react';
import { YearlyRoadmap } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface YearlyRoadmapCardProps {
  roadmap: YearlyRoadmap;
  isActive?: boolean;
  completedItems?: number;
}

export function YearlyRoadmapCard({ roadmap, isActive, completedItems = 0 }: YearlyRoadmapCardProps) {
  const colorStyles = {
    blue: {
      bg: 'bg-skillup-blue-light',
      border: 'border-skillup-blue/30',
      text: 'text-skillup-blue-dark',
      iconBg: 'bg-skillup-blue',
    },
    green: {
      bg: 'bg-skillup-green-light',
      border: 'border-skillup-green/30',
      text: 'text-skillup-green-dark',
      iconBg: 'bg-skillup-green',
    },
    orange: {
      bg: 'bg-skillup-orange-light',
      border: 'border-skillup-orange/30',
      text: 'text-skillup-orange',
      iconBg: 'bg-skillup-orange',
    },
    purple: {
      bg: 'bg-skillup-purple-light',
      border: 'border-skillup-purple/30',
      text: 'text-skillup-purple',
      iconBg: 'bg-skillup-purple',
    },
  };

  const colors = colorStyles[roadmap.color as keyof typeof colorStyles] || colorStyles.blue;

  return (
    <div className={cn(
      'rounded-2xl border-2 p-6 transition-all duration-300',
      colors.bg,
      colors.border,
      isActive && 'ring-2 ring-offset-2 ring-primary'
    )}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center text-2xl',
          colors.iconBg
        )}>
          {roadmap.icon}
        </div>
        <div>
          <span className={cn('text-sm font-medium', colors.text)}>Year {roadmap.year}</span>
          <h3 className="font-bold text-foreground">{roadmap.title}</h3>
        </div>
      </div>

      {/* Items */}
      <ul className="space-y-3">
        {roadmap.items.map((item, index) => {
          const isCompleted = index < completedItems;
          return (
            <li key={index} className="flex items-start gap-3">
              <div className={cn(
                'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                isCompleted ? colors.iconBg : 'bg-background border-2 border-border'
              )}>
                {isCompleted && <Check size={12} className="text-primary-foreground" />}
              </div>
              <span className={cn(
                'text-sm',
                isCompleted ? 'text-foreground line-through opacity-60' : 'text-foreground'
              )}>
                {item}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
