import { useNavigate } from 'react-router-dom';
import { ArrowRight, Filter } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { CourseCard } from '@/components/cards/CourseCard';
import { courses } from '@/data/mockData';

export default function Courses() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('all');

  const filteredCourses = filter === 'all' 
    ? courses 
    : courses.filter(c => c.level === filter);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <Button onClick={() => navigate('/dashboard')} variant="default">
              Go to Dashboard
            </Button>
          </div>
        </header>

        <main className="container mx-auto max-w-6xl px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Recommended Courses
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Hand-picked courses from top platforms to help you master the skills you need
            </p>

            {/* Filters */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <Filter size={18} className="text-muted-foreground" />
              {['all', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
                <Button
                  key={level}
                  variant={filter === level ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(level)}
                >
                  {level === 'all' ? 'All Levels' : level}
                </Button>
              ))}
            </div>
          </div>

          {/* Course Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCourses.map((course, index) => (
              <div 
                key={course.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CourseCard course={course} />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Ready to track your learning journey?
            </p>
            <Button variant="hero" size="xl" onClick={() => navigate('/dashboard')}>
              Go to Progress Dashboard
              <ArrowRight size={20} />
            </Button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
