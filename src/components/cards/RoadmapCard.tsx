import { Play, Check, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RoadmapItem } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface RoadmapCardProps {
  item: RoadmapItem;
  index: number;
  onStart?: () => void;
}

export function RoadmapCard({ item, index, onStart }: RoadmapCardProps) {
  return (
    <div className={cn(
      'relative pl-8 pb-8 last:pb-0',
      'before:absolute before:left-3 before:top-10 before:bottom-0 before:w-0.5',
      item.completed ? 'before:bg-secondary' : 'before:bg-border',
      'last:before:hidden'
    )}>
      {/* Timeline dot */}
      <div className={cn(
        'absolute left-0 top-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold',
        item.completed && 'bg-secondary text-secondary-foreground',
        item.current && 'bg-primary text-primary-foreground ring-4 ring-primary/20',
        !item.completed && !item.current && 'bg-muted text-muted-foreground border-2 border-border'
      )}>
        {item.completed ? <Check size={14} /> : index + 1}
      </div>

      {/* Card content */}
      <div className={cn(
        'bg-card rounded-xl border p-5 ml-4 transition-all duration-300',
        item.current ? 'border-primary shadow-glow' : 'border-border hover:border-primary/30 hover:shadow-md'
      )}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              {item.current && (
                <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                  Current
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
            
            {/* Meta info */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {item.duration}
              </span>
              <span className={cn(
                'px-2 py-0.5 rounded-full',
                item.level === 'Beginner' && 'bg-skillup-green-light text-skillup-green-dark',
                item.level === 'Intermediate' && 'bg-skillup-blue-light text-skillup-blue-dark',
                item.level === 'Advanced' && 'bg-skillup-purple-light text-skillup-purple-dark'
              )}>
                {item.level}
              </span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 text-xs bg-muted rounded-full text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Action button */}
          <Button
            size="sm"
            variant={item.completed ? 'secondary' : item.current ? 'default' : 'outline'}
            onClick={onStart}
            disabled={item.completed}
          >
            {item.completed ? (
              <>
                <Check size={14} />
                Done
              </>
            ) : (
              <>
                <Play size={14} />
                Start
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
