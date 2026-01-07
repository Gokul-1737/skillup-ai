import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles, Code, Wrench, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { StepIndicator } from '@/components/shared/StepIndicator';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { useApp } from '@/contexts/AppContext';
import { extractedSkills } from '@/data/mockData';

const steps = [
  { id: 1, title: 'Upload' },
  { id: 2, title: 'Skills' },
  { id: 3, title: 'Career' },
  { id: 4, title: 'Gaps' },
  { id: 5, title: 'Roadmap' },
];

export default function SkillExtraction() {
  const navigate = useNavigate();
  const { userData, updateUser } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [revealedSkills, setRevealedSkills] = useState<number>(0);

  useEffect(() => {
    // Simulate AI analysis
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isAnalyzing && revealedSkills < extractedSkills.length) {
      const timer = setTimeout(() => {
        setRevealedSkills(prev => prev + 1);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isAnalyzing, revealedSkills]);

  const handleContinue = () => {
    updateUser({ extractedSkills, currentStep: 2 });
    navigate('/career-selection');
  };

  const categorizedSkills = {
    technical: extractedSkills.filter(s => s.category === 'technical'),
    tools: extractedSkills.filter(s => s.category === 'tool'),
    soft: extractedSkills.filter(s => s.category === 'soft'),
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <StepIndicator steps={steps} currentStep={2} className="hidden md:flex max-w-md" />
          </div>
        </header>

        <main className="container mx-auto max-w-4xl px-4 py-12">
          {isAnalyzing ? (
            <div className="text-center py-20">
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 gradient-bg rounded-full flex items-center justify-center animate-pulse">
                  <Sparkles size={40} className="text-primary-foreground" />
                </div>
                <div className="absolute inset-0 w-24 h-24 border-4 border-primary/30 rounded-full animate-spin border-t-primary" />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                Analyzing Your Resume...
              </h2>
              <p className="text-muted-foreground">
                Our AI is extracting skills from <span className="font-medium text-foreground">{userData.resumeFileName || 'your resume'}</span>
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-medium mb-4">
                  <CheckCircle2 size={16} />
                  Analysis Complete
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  We Found Your Skills!
                </h1>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  AI analyzed your resume and identified these skills. Review and confirm before we proceed.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {/* Technical Skills */}
                <div className="bg-card rounded-2xl border border-border p-6 animate-slide-up">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-skillup-blue-light rounded-lg flex items-center justify-center">
                      <Code size={20} className="text-skillup-blue-dark" />
                    </div>
                    <h3 className="font-semibold text-foreground">Technical</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categorizedSkills.technical.map((skill, index) => (
                      <div 
                        key={skill.id}
                        className={`transition-all duration-300 ${
                          index < revealedSkills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                      >
                        <SkillBadge name={skill.name} status="learned" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools */}
                <div className="bg-card rounded-2xl border border-border p-6 animate-slide-up delay-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-skillup-green-light rounded-lg flex items-center justify-center">
                      <Wrench size={20} className="text-skillup-green-dark" />
                    </div>
                    <h3 className="font-semibold text-foreground">Tools</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categorizedSkills.tools.map((skill, index) => (
                      <div 
                        key={skill.id}
                        className={`transition-all duration-300 ${
                          index + categorizedSkills.technical.length < revealedSkills 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-4'
                        }`}
                      >
                        <SkillBadge name={skill.name} status="learned" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Soft Skills */}
                <div className="bg-card rounded-2xl border border-border p-6 animate-slide-up delay-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-skillup-purple-light rounded-lg flex items-center justify-center">
                      <Users size={20} className="text-skillup-purple" />
                    </div>
                    <h3 className="font-semibold text-foreground">Soft Skills</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categorizedSkills.soft.map((skill, index) => (
                      <div 
                        key={skill.id}
                        className={`transition-all duration-300 ${
                          index + categorizedSkills.technical.length + categorizedSkills.tools.length < revealedSkills 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-4'
                        }`}
                      >
                        <SkillBadge name={skill.name} status="learned" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-muted/50 rounded-2xl p-6 mb-8 animate-slide-up delay-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">{extractedSkills.length}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Skills Identified</h3>
                    <p className="text-sm text-muted-foreground">
                      Great start! Now let's choose your career goal to identify gaps.
                    </p>
                  </div>
                </div>
              </div>

              {/* Continue Button */}
              <div className="flex justify-center">
                <Button
                  variant="hero"
                  size="xl"
                  onClick={handleContinue}
                  disabled={revealedSkills < extractedSkills.length}
                >
                  Choose Career Goal
                  <ArrowRight size={20} />
                </Button>
              </div>
            </>
          )}
        </main>
      </div>
    </PageTransition>
  );
}
