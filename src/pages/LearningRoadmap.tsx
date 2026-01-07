import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { StepIndicator } from '@/components/shared/StepIndicator';
import { RoadmapCard } from '@/components/cards/RoadmapCard';
import { useApp } from '@/contexts/AppContext';
import { roadmapItems } from '@/data/mockData';

const steps = [
  { id: 1, title: 'Upload' },
  { id: 2, title: 'Skills' },
  { id: 3, title: 'Career' },
  { id: 4, title: 'Gaps' },
  { id: 5, title: 'Roadmap' },
];

export default function LearningRoadmap() {
  const navigate = useNavigate();
  const { userData } = useApp();

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <StepIndicator steps={steps} currentStep={5} className="hidden md:flex max-w-md" />
          </div>
        </header>

        <main className="container mx-auto max-w-4xl px-4 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
              <BookOpen size={16} />
              Your Personalized Path
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Learning Roadmap
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Follow this step-by-step roadmap to become a{' '}
              <span className="font-medium text-foreground">{userData.selectedCareer?.title}</span>
            </p>
          </div>

          {/* Roadmap Timeline */}
          <div className="mb-12">
            {roadmapItems.map((item, index) => (
              <div 
                key={item.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <RoadmapCard item={item} index={index} />
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 mb-8 animate-slide-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-foreground mb-1">Total Learning Time</h3>
                <p className="text-sm text-muted-foreground">
                  ~25 weeks to complete all modules
                </p>
              </div>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{roadmapItems.length}</div>
                  <div className="text-xs text-muted-foreground">Modules</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">10+</div>
                  <div className="text-xs text-muted-foreground">Skills</div>
                </div>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-center">
            <Button variant="hero" size="xl" onClick={() => navigate('/courses')}>
              View Recommended Courses
              <ArrowRight size={20} />
            </Button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
