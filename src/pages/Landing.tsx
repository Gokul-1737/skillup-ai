import { useNavigate } from 'react-router-dom';
import { ArrowRight, Upload, Sparkles, Target, TrendingUp, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import heroStudent from '@/assets/hero-student.png';

const features = [
  {
    icon: Upload,
    title: 'Resume Analysis',
    description: 'Upload your resume and let AI extract your current skills',
  },
  {
    icon: Target,
    title: 'Career Goals',
    description: 'Choose from trending career paths tailored for you',
  },
  {
    icon: Sparkles,
    title: 'Skill Gap Analysis',
    description: 'Discover exactly what skills you need to develop',
  },
  {
    icon: BookOpen,
    title: 'Learning Roadmap',
    description: 'Get a personalized step-by-step learning path',
  },
  {
    icon: TrendingUp,
    title: 'Track Progress',
    description: 'Monitor your journey with visual progress tracking',
  },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <Button onClick={() => navigate('/auth')} variant="default">
              Get Started
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto max-w-6xl relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-slide-up">
                  <Sparkles size={16} />
                  AI-Powered Career Guidance
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 animate-slide-up delay-100">
                  Become{' '}
                  <span className="gradient-text">Job-Ready</span>{' '}
                  with AI
                </h1>
                
                <p className="text-lg text-muted-foreground mb-8 max-w-xl animate-slide-up delay-200">
                  Transform your career journey with personalized learning roadmaps, 
                  skill gap analysis, and curated courses designed for college students.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up delay-300">
                  <Button 
                    variant="hero" 
                    size="xl" 
                    onClick={() => navigate('/auth')}
                  >
                    Get Started Free
                    <ArrowRight size={20} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="xl"
                    onClick={() => navigate('/auth', { state: { guest: true } })}
                  >
                    Continue as Guest
                  </Button>
                </div>

                {/* Stats */}
                <div className="flex gap-8 mt-12 justify-center lg:justify-start animate-slide-up delay-400">
                  <div>
                    <div className="text-2xl font-bold text-foreground">10K+</div>
                    <div className="text-sm text-muted-foreground">Students</div>
                  </div>
                  <div className="w-px bg-border" />
                  <div>
                    <div className="text-2xl font-bold text-foreground">50+</div>
                    <div className="text-sm text-muted-foreground">Career Paths</div>
                  </div>
                  <div className="w-px bg-border" />
                  <div>
                    <div className="text-2xl font-bold text-foreground">200+</div>
                    <div className="text-sm text-muted-foreground">Courses</div>
                  </div>
                </div>
              </div>

              {/* Right - Hero image */}
              <div className="relative animate-slide-in-right delay-200">
                <div className="absolute inset-0 gradient-bg rounded-3xl blur-3xl opacity-20 animate-pulse-slow" />
                <img 
                  src={heroStudent} 
                  alt="Student learning with AI" 
                  className="relative rounded-3xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Your Path to Success
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to bridge the gap between academics and industry requirements
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="bg-card rounded-2xl p-6 border border-border card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4">
                    <feature.icon size={24} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="gradient-bg rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-30" />
              
              <h2 className="relative text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="relative text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                Join thousands of students who are already building their dream careers with SkillUp AI
              </p>
              <Button 
                size="xl" 
                className="relative bg-card text-foreground hover:bg-card/90"
                onClick={() => navigate('/auth')}
              >
                Start Now – It's Free
                <ArrowRight size={20} />
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-border">
          <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
            <Logo size="sm" />
            <p className="text-sm text-muted-foreground">
              © 2025 SkillUp AI. Empowering students worldwide.
            </p>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
}
