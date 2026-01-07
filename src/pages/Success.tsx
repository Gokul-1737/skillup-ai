import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Rocket, Award, Briefcase, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { useApp } from '@/contexts/AppContext';
import successCelebration from '@/assets/success-celebration.png';

export default function Success() {
  const navigate = useNavigate();
  const { userData } = useApp();

  const achievements = [
    { icon: CheckCircle2, text: 'All core skills mastered', color: 'text-skillup-green' },
    { icon: Briefcase, text: 'Ready for internships & jobs', color: 'text-skillup-blue' },
    { icon: Star, text: 'Hackathon & project experience', color: 'text-skillup-yellow' },
    { icon: Award, text: 'Resume built – ready to apply!', color: 'text-skillup-purple' },
  ];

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
            {/* Celebration Image */}
            <div className="relative inline-block mb-8 animate-bounce-gentle">
              <div className="absolute inset-0 gradient-bg rounded-full blur-3xl opacity-30" />
              <img 
                src={successCelebration} 
                alt="Success celebration" 
                className="relative w-64 h-64 object-cover rounded-full mx-auto"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-medium mb-4 animate-slide-up">
              <Rocket size={16} />
              Congratulations!
            </div>

            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 animate-slide-up delay-100">
              You're Ready for the{' '}
              <span className="gradient-text">Hackathon!</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-slide-up delay-200">
              You've completed your learning journey and are now equipped with all the skills 
              needed to become a successful {userData.selectedCareer?.title || 'Data Analyst'}.
            </p>
          </div>

          {/* Achievements */}
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {achievements.map((achievement, index) => (
              <div 
                key={achievement.text}
                className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border animate-slide-up"
                style={{ animationDelay: `${(index + 3) * 100}ms` }}
              >
                <div className={`${achievement.color}`}>
                  <achievement.icon size={28} />
                </div>
                <span className="font-medium text-foreground">{achievement.text}</span>
              </div>
            ))}
          </div>

          {/* Stats Summary */}
          <div className="bg-muted/50 rounded-2xl p-8 mb-12 animate-slide-up delay-500">
            <h2 className="text-xl font-semibold text-foreground mb-6 text-center">Your Journey Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold gradient-text">10+</div>
                <div className="text-sm text-muted-foreground">Skills Learned</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">6</div>
                <div className="text-sm text-muted-foreground">Courses Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">48+</div>
                <div className="text-sm text-muted-foreground">Hours Invested</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">5</div>
                <div className="text-sm text-muted-foreground">Badges Earned</div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-500">
            <Button 
              variant="hero" 
              size="xl"
              onClick={() => navigate('/career-selection')}
            >
              Explore More Careers
              <ArrowRight size={20} />
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
