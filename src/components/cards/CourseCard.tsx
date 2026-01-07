import { Star, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Course } from '@/data/mockData';

interface CourseCardProps {
  course: Course;
  onStart?: () => void;
}

export function CourseCard({ course, onStart }: CourseCardProps) {
  return (
    <div className="group bg-card rounded-2xl border border-border p-5 card-hover">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">{course.platformIcon}</div>
        <span className={`
          px-2.5 py-1 text-xs font-medium rounded-full
          ${course.level === 'Beginner' ? 'bg-skillup-green-light text-skillup-green-dark' : ''}
          ${course.level === 'Intermediate' ? 'bg-skillup-blue-light text-skillup-blue-dark' : ''}
          ${course.level === 'Advanced' ? 'bg-skillup-purple-light text-skillup-purple-dark' : ''}
        `}>
          {course.level}
        </span>
      </div>

      {/* Title & Platform */}
      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
        {course.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-4">{course.platform}</p>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock size={14} />
          {course.duration}
        </span>
        <span className="flex items-center gap-1">
          <Star size={14} className="text-skillup-yellow fill-skillup-yellow" />
          {course.rating}
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {course.skills.map((skill) => (
          <span
            key={skill}
            className="px-2 py-0.5 text-xs bg-muted rounded-full text-muted-foreground"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* CTA */}
      <Button 
        onClick={onStart} 
        className="w-full group-hover:translate-x-0"
        variant="default"
      >
        Start Learning
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
}
