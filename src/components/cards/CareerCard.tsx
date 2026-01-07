import { TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CareerGoal } from '@/data/mockData';

interface CareerCardProps {
  career: CareerGoal;
  selected?: boolean;
  onClick?: () => void;
}

export function CareerCard({ career, selected, onClick }: CareerCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 card-hover bg-card',
        selected 
          ? 'border-primary shadow-glow' 
          : 'border-border hover:border-primary/50'
      )}
    >
      {/* Selection indicator */}
      {selected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 gradient-bg rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Icon */}
      <div className="text-4xl mb-4">{career.icon}</div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {career.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {career.description}
      </p>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{career.avgSalary}</span>
        <span className="flex items-center gap-1 text-skillup-green font-medium">
          <TrendingUp size={12} />
          {career.growthRate}
        </span>
      </div>

      {/* Required skills preview */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {career.requiredSkills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-2 py-0.5 text-xs bg-muted rounded-full text-muted-foreground"
          >
            {skill}
          </span>
        ))}
        {career.requiredSkills.length > 3 && (
          <span className="px-2 py-0.5 text-xs bg-muted rounded-full text-muted-foreground">
            +{career.requiredSkills.length - 3}
          </span>
        )}
      </div>
    </div>
  );
}
