import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { useApp } from '@/contexts/AppContext';

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { updateUser } = useApp();
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const isGuest = location.state?.guest;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      isLoggedIn: true,
      isGuest: false,
      name: formData.name || 'User',
      email: formData.email,
    });
    navigate('/onboarding');
  };

  const handleGuest = () => {
    updateUser({
      isLoggedIn: true,
      isGuest: true,
      name: 'Guest User',
    });
    navigate('/onboarding');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background flex">
        {/* Left side - Branding */}
        <div className="hidden lg:flex flex-1 gradient-bg p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-20" />
          
          <div className="relative">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary-foreground/20 rounded-xl backdrop-blur-sm">
                <Sparkles size={28} className="text-primary-foreground" />
              </div>
              <span className="text-2xl font-display font-bold text-primary-foreground">
                SkillUp AI
              </span>
            </div>
          </div>
          
          <div className="relative">
            <h1 className="text-4xl font-display font-bold text-primary-foreground mb-4">
              Your Career Journey Starts Here
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Join thousands of students building their dream careers with personalized AI guidance.
            </p>
          </div>

          <div className="relative flex items-center gap-8 text-primary-foreground/80">
            <div>
              <div className="text-2xl font-bold text-primary-foreground">10K+</div>
              <div className="text-sm">Active Students</div>
            </div>
            <div className="w-px h-10 bg-primary-foreground/30" />
            <div>
              <div className="text-2xl font-bold text-primary-foreground">95%</div>
              <div className="text-sm">Success Rate</div>
            </div>
            <div className="w-px h-10 bg-primary-foreground/30" />
            <div>
              <div className="text-2xl font-bold text-primary-foreground">50+</div>
              <div className="text-sm">Career Paths</div>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-8">
              <Logo size="lg" />
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                {isGuest ? 'Continue as Guest' : isLogin ? 'Welcome Back!' : 'Create Account'}
              </h2>
              <p className="text-muted-foreground">
                {isGuest 
                  ? 'Explore SkillUp AI without signing up'
                  : isLogin 
                    ? 'Sign in to continue your journey' 
                    : 'Start your career transformation today'
                }
              </p>
            </div>

            {isGuest ? (
              <div className="space-y-6">
                <div className="bg-muted/50 rounded-xl p-6 border border-border">
                  <p className="text-sm text-muted-foreground mb-4">
                    As a guest, you can explore all features but your progress won't be saved. 
                    Create an account anytime to save your learning journey.
                  </p>
                  <Button onClick={handleGuest} variant="hero" size="lg" className="w-full">
                    Continue as Guest
                    <ArrowRight size={18} />
                  </Button>
                </div>
                <div className="text-center">
                  <Button 
                    variant="link" 
                    onClick={() => navigate('/auth')}
                    className="text-muted-foreground"
                  >
                    Or create a free account
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-10 h-12"
                      required
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 h-12"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 h-12"
                    required
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={18} />
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-background text-muted-foreground">or</span>
                  </div>
                </div>

                <Button 
                  type="button" 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={handleGuest}
                >
                  Continue as Guest
                </Button>

                <p className="text-center text-sm text-muted-foreground mt-6">
                  {isLogin ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-primary font-medium hover:underline"
                  >
                    {isLogin ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
