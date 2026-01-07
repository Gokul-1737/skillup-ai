import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, ArrowRight, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { useApp } from '@/contexts/AppContext';

export default function Onboarding() {
  const navigate = useNavigate();
  const { updateUser } = useApp();
  const [selectedPath, setSelectedPath] = useState<'resume' | 'beginner' | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile?.type === 'application/pdf') {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleContinue = () => {
    if (selectedPath === 'resume' && file) {
      updateUser({
        hasResume: true,
        resumeFileName: file.name,
        isBeginnerPath: false,
      });
      navigate('/skill-extraction');
    } else if (selectedPath === 'beginner') {
      updateUser({
        hasResume: false,
        isBeginnerPath: true,
      });
      navigate('/career-selection');
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <Logo size="md" />
          </div>
        </header>

        <main className="container mx-auto max-w-4xl px-4 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
              <Sparkles size={16} />
              Let's Get Started
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Choose Your Path
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Select how you'd like to begin your career journey with SkillUp AI
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Resume Path */}
            <div
              onClick={() => setSelectedPath('resume')}
              className={`
                relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300
                ${selectedPath === 'resume' 
                  ? 'border-primary bg-primary/5 shadow-glow' 
                  : 'border-border hover:border-primary/50 bg-card'
                }
              `}
            >
              {selectedPath === 'resume' && (
                <div className="absolute -top-2 -right-2 w-6 h-6 gradient-bg rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              
              <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-4">
                <Upload size={28} className="text-primary-foreground" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                I Have a Resume
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload your resume and let AI analyze your existing skills to create a personalized roadmap
              </p>

              {selectedPath === 'resume' && (
                <div className="mt-4 animate-fade-in">
                  <div
                    onDrop={handleDrop}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    className={`
                      border-2 border-dashed rounded-xl p-6 text-center transition-colors
                      ${isDragging ? 'border-primary bg-primary/10' : 'border-border'}
                      ${file ? 'bg-secondary/10 border-secondary' : ''}
                    `}
                  >
                    {file ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText size={24} className="text-secondary" />
                        <span className="font-medium text-foreground">{file.name}</span>
                      </div>
                    ) : (
                      <>
                        <Upload size={32} className="mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Drag & drop your resume here
                        </p>
                        <label className="cursor-pointer">
                          <span className="text-sm text-primary font-medium hover:underline">
                            or browse files
                          </span>
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileSelect}
                            className="hidden"
                          />
                        </label>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Beginner Path */}
            <div
              onClick={() => setSelectedPath('beginner')}
              className={`
                relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300
                ${selectedPath === 'beginner' 
                  ? 'border-primary bg-primary/5 shadow-glow' 
                  : 'border-border hover:border-primary/50 bg-card'
                }
              `}
            >
              {selectedPath === 'beginner' && (
                <div className="absolute -top-2 -right-2 w-6 h-6 gradient-bg rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              
              <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <User size={28} className="text-secondary-foreground" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                I'm Just Starting Out
              </h3>
              <p className="text-sm text-muted-foreground">
                No resume? No problem! Get a complete year-by-year roadmap tailored to your career goals
              </p>

              {selectedPath === 'beginner' && (
                <div className="mt-4 p-4 bg-secondary/10 rounded-xl animate-fade-in">
                  <p className="text-sm text-muted-foreground">
                    ✨ Perfect for freshers and college students looking to build their career from scratch
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-center">
            <Button
              variant="hero"
              size="xl"
              onClick={handleContinue}
              disabled={!selectedPath || (selectedPath === 'resume' && !file)}
            >
              Continue
              <ArrowRight size={20} />
            </Button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
