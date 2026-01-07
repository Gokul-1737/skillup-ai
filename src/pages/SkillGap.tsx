import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { StepIndicator } from '@/components/shared/StepIndicator';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { ProgressBar } from '@/components/shared/ProgressBar';
import { useApp } from '@/contexts/AppContext';
import { extractedSkills, missingSkills } from '@/data/mockData';

const steps = [
  { id: 1, title: 'Upload' },
  { id: 2, title: 'Skills' },
  { id: 3, title: 'Career' },
  { id: 4, title: 'Gaps' },
  { id: 5, title: 'Roadmap' },
];

export default function SkillGap() {
  const navigate = useNavigate();
  const { userData, updateUser } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  const allSkills = [...extractedSkills.map(s => ({ ...s, learned: true })), ...missingSkills];
  const learnedCount = extractedSkills.length;
  const totalRequired = allSkills.length;
  const progressPercentage = Math.round((learnedCount / totalRequired) * 100);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    updateUser({ currentStep: 5 });
    navigate('/learning-roadmap');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <StepIndicator steps={steps} currentStep={4} className="hidden md:flex max-w-md" />
          </div>
        </header>

        <main className="container mx-auto max-w-4xl px-4 py-12">
          {isAnalyzing ? (
            <div className="text-center py-20">
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 bg-skillup-orange-light rounded-full flex items-center justify-center">
                  <AlertCircle size={40} className="text-skillup-orange animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                Analyzing Skill Gaps...
              </h2>
              <p className="text-muted-foreground">
                Comparing your skills with {userData.selectedCareer?.title || 'career'} requirements
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  Skill Gap Analysis
                </h1>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Here's how your current skills compare to what's needed for{' '}
                  <span className="font-medium text-foreground">{userData.selectedCareer?.title}</span>
                </p>
              </div>

              {/* Progress Overview */}
              <div className="bg-card rounded-2xl border border-border p-6 mb-8 animate-slide-up">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Overall Readiness</h3>
                    <p className="text-sm text-muted-foreground">
                      You have {learnedCount} of {totalRequired} required skills
                    </p>
                  </div>
                  <div className="flex-1 max-w-sm">
                    <ProgressBar progress={progressPercentage} showLabel size="lg" />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {/* Skills You Have */}
                <div className="bg-card rounded-2xl border border-border p-6 animate-slide-up delay-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-skillup-green-light rounded-lg flex items-center justify-center">
                      <CheckCircle2 size={20} className="text-skillup-green-dark" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Skills You Have</h3>
                      <p className="text-sm text-muted-foreground">{extractedSkills.length} skills</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {extractedSkills.map((skill) => (
                      <SkillBadge key={skill.id} name={skill.name} status="learned" />
                    ))}
                  </div>
                </div>

                {/* Skills to Learn */}
                <div className="bg-card rounded-2xl border border-border p-6 animate-slide-up delay-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-skillup-orange-light rounded-lg flex items-center justify-center">
                      <AlertCircle size={20} className="text-skillup-orange" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Skills to Learn</h3>
                      <p className="text-sm text-muted-foreground">{missingSkills.length} skills needed</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {missingSkills.map((skill) => (
                      <SkillBadge key={skill.id} name={skill.name} status="to-learn" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Skills Checklist */}
              <div className="bg-muted/50 rounded-2xl p-6 mb-8 animate-slide-up delay-300">
                <h3 className="font-semibold text-foreground mb-4">Required Skills Checklist</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {allSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        skill.learned ? 'bg-skillup-green-light/50' : 'bg-card border border-border'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        skill.learned ? 'bg-skillup-green' : 'border-2 border-muted-foreground'
                      }`}>
                        {skill.learned && (
                          <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={skill.learned ? 'text-foreground' : 'text-muted-foreground'}>
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Continue Button */}
              <div className="flex justify-center">
                <Button variant="hero" size="xl" onClick={handleContinue}>
                  View Learning Roadmap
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
