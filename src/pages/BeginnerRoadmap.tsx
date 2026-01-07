import { useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { YearlyRoadmapCard } from '@/components/cards/YearlyRoadmapCard';
import { StepIndicator } from '@/components/shared/StepIndicator';
import { useApp } from '@/contexts/AppContext';
import { yearlyRoadmap } from '@/data/mockData';

const beginnerSteps = [
  { id: 1, title: 'Career' },
  { id: 2, title: 'Roadmap' },
  { id: 3, title: 'Courses' },
  { id: 4, title: 'Progress' },
];

export default function BeginnerRoadmap() {
  const navigate = useNavigate();
  const { userData } = useApp();

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <StepIndicator steps={beginnerSteps} currentStep={2} className="hidden md:flex max-w-md" />
          </div>
        </header>

        <main className="container mx-auto max-w-6xl px-4 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-medium mb-4">
              <GraduationCap size={16} />
              Beginner's Complete Guide
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Your 4-Year Roadmap to Become a{' '}
              <span className="gradient-text">{userData.selectedCareer?.title}</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive year-by-year guide for college students. No prior experience needed – 
              we'll take you from zero to job-ready!
            </p>
          </div>

          {/* Year-wise Roadmap */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {yearlyRoadmap.map((roadmap, index) => (
              <div 
                key={roadmap.year}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <YearlyRoadmapCard 
                  roadmap={roadmap} 
                  isActive={index === 0}
                  completedItems={index === 0 ? 2 : 0}
                />
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div className="bg-card rounded-2xl border border-border p-8 mb-8 animate-slide-up delay-400">
            <h3 className="text-xl font-semibold text-foreground mb-4">By the End of Year 4, You'll Have:</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-skillup-blue-light rounded-xl text-center">
                <div className="text-2xl font-bold text-skillup-blue-dark mb-1">10+</div>
                <div className="text-sm text-skillup-blue-dark">Technical Skills</div>
              </div>
              <div className="p-4 bg-skillup-green-light rounded-xl text-center">
                <div className="text-2xl font-bold text-skillup-green-dark mb-1">5+</div>
                <div className="text-sm text-skillup-green-dark">Major Projects</div>
              </div>
              <div className="p-4 bg-skillup-orange-light rounded-xl text-center">
                <div className="text-2xl font-bold text-skillup-orange mb-1">3+</div>
                <div className="text-sm text-skillup-orange">Certifications</div>
              </div>
              <div className="p-4 bg-skillup-purple-light rounded-xl text-center">
                <div className="text-2xl font-bold text-skillup-purple mb-1">1</div>
                <div className="text-sm text-skillup-purple">Job-Ready Resume</div>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-center">
            <Button variant="hero" size="xl" onClick={() => navigate('/courses')}>
              Explore Recommended Courses
              <ArrowRight size={20} />
            </Button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
