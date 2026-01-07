import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { StepIndicator } from '@/components/shared/StepIndicator';
import { CareerCard } from '@/components/cards/CareerCard';
import { useApp } from '@/contexts/AppContext';
import { careerGoals, CareerGoal } from '@/data/mockData';

const steps = [
  { id: 1, title: 'Upload' },
  { id: 2, title: 'Skills' },
  { id: 3, title: 'Career' },
  { id: 4, title: 'Gaps' },
  { id: 5, title: 'Roadmap' },
];

const beginnerSteps = [
  { id: 1, title: 'Career' },
  { id: 2, title: 'Roadmap' },
  { id: 3, title: 'Courses' },
  { id: 4, title: 'Progress' },
];

export default function CareerSelection() {
  const navigate = useNavigate();
  const { userData, updateUser } = useApp();
  const [selectedCareer, setSelectedCareer] = useState<CareerGoal | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCareers = careerGoals.filter(career =>
    career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    career.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContinue = () => {
    if (selectedCareer) {
      updateUser({ selectedCareer, currentStep: userData.isBeginnerPath ? 2 : 3 });
      if (userData.isBeginnerPath) {
        navigate('/beginner-roadmap');
      } else {
        navigate('/skill-gap');
      }
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <StepIndicator 
              steps={userData.isBeginnerPath ? beginnerSteps : steps} 
              currentStep={userData.isBeginnerPath ? 1 : 3} 
              className="hidden md:flex max-w-md" 
            />
          </div>
        </header>

        <main className="container mx-auto max-w-6xl px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Choose Your Dream Career
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Select the career path you want to pursue. We'll create a personalized roadmap to get you there.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search careers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 h-12 rounded-xl"
              />
            </div>
          </div>

          {/* Career Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCareers.map((career, index) => (
              <div 
                key={career.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CareerCard
                  career={career}
                  selected={selectedCareer?.id === career.id}
                  onClick={() => setSelectedCareer(career)}
                />
              </div>
            ))}
          </div>

          {/* Selected Career Summary */}
          {selectedCareer && (
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8 animate-scale-in">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{selectedCareer.icon}</span>
                  <div>
                    <h3 className="font-semibold text-foreground">You selected: {selectedCareer.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedCareer.description}</p>
                  </div>
                </div>
                <Button variant="hero" size="lg" onClick={handleContinue}>
                  {userData.isBeginnerPath ? 'View Roadmap' : 'Analyze Gaps'}
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          )}

          {/* Continue Button (mobile) */}
          {selectedCareer && (
            <div className="flex justify-center md:hidden">
              <Button variant="hero" size="xl" onClick={handleContinue}>
                {userData.isBeginnerPath ? 'View Roadmap' : 'Analyze Skill Gaps'}
                <ArrowRight size={20} />
              </Button>
            </div>
          )}
        </main>
      </div>
    </PageTransition>
  );
}
