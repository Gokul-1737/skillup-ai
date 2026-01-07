import { useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  Flame, 
  Clock, 
  BookOpen, 
  ArrowRight, 
  TrendingUp,
  Target,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { PageTransition } from '@/components/shared/PageTransition';
import { ProgressBar } from '@/components/shared/ProgressBar';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { useApp } from '@/contexts/AppContext';
import { userProgress } from '@/data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const { userData } = useApp();

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="md" />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-skillup-orange-light rounded-full">
                <Flame size={16} className="text-skillup-orange" />
                <span className="text-sm font-medium text-skillup-orange">{userProgress.streakDays} day streak</span>
              </div>
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto max-w-6xl px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
              Welcome back, {userData.name || 'Learner'}! 👋
            </h1>
            <p className="text-muted-foreground">
              Keep up the great work on your journey to become a {userData.selectedCareer?.title || 'Data Analyst'}
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-xl border border-border p-5 animate-slide-up">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-skillup-blue-light rounded-lg flex items-center justify-center">
                  <TrendingUp size={20} className="text-skillup-blue-dark" />
                </div>
                <span className="text-sm text-muted-foreground">Progress</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{userProgress.overallProgress}%</div>
              <ProgressBar progress={userProgress.overallProgress} size="sm" className="mt-2" />
            </div>

            <div className="bg-card rounded-xl border border-border p-5 animate-slide-up delay-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-skillup-green-light rounded-lg flex items-center justify-center">
                  <BookOpen size={20} className="text-skillup-green-dark" />
                </div>
                <span className="text-sm text-muted-foreground">Courses</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {userProgress.coursesCompleted}/{userProgress.coursesCompleted + userProgress.coursesInProgress + 3}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Completed</p>
            </div>

            <div className="bg-card rounded-xl border border-border p-5 animate-slide-up delay-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-skillup-purple-light rounded-lg flex items-center justify-center">
                  <Clock size={20} className="text-skillup-purple" />
                </div>
                <span className="text-sm text-muted-foreground">Hours</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{userProgress.hoursLearned}</div>
              <p className="text-sm text-muted-foreground mt-1">Total learned</p>
            </div>

            <div className="bg-card rounded-xl border border-border p-5 animate-slide-up delay-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-skillup-orange-light rounded-lg flex items-center justify-center">
                  <Trophy size={20} className="text-skillup-orange" />
                </div>
                <span className="text-sm text-muted-foreground">Badges</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {userProgress.badges.filter(b => b.earned).length}/{userProgress.badges.length}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Earned</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Skills Progress */}
            <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6 animate-slide-up delay-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">Skills Progress</h2>
                <Button variant="ghost" size="sm" onClick={() => navigate('/courses')}>
                  View all
                </Button>
              </div>

              <div className="space-y-6">
                {/* Completed */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Target size={16} className="text-skillup-green" />
                    <span className="text-sm font-medium text-foreground">Learned</span>
                    <span className="text-xs text-muted-foreground">({userProgress.completedSkills.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {userProgress.completedSkills.map((skill) => (
                      <SkillBadge key={skill} name={skill} status="learned" />
                    ))}
                  </div>
                </div>

                {/* In Progress */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={16} className="text-skillup-blue" />
                    <span className="text-sm font-medium text-foreground">In Progress</span>
                    <span className="text-xs text-muted-foreground">({userProgress.inProgressSkills.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {userProgress.inProgressSkills.map((skill) => (
                      <SkillBadge key={skill} name={skill} status="in-progress" />
                    ))}
                  </div>
                </div>

                {/* To Learn */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={16} className="text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">To Learn</span>
                    <span className="text-xs text-muted-foreground">({userProgress.toLearnSkills.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {userProgress.toLearnSkills.map((skill) => (
                      <SkillBadge key={skill} name={skill} status="to-learn" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="bg-card rounded-2xl border border-border p-6 animate-slide-up delay-200">
              <div className="flex items-center gap-2 mb-6">
                <Award size={20} className="text-skillup-yellow" />
                <h2 className="text-lg font-semibold text-foreground">Badges</h2>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {userProgress.badges.map((badge) => (
                  <div 
                    key={badge.id}
                    className={`
                      flex flex-col items-center p-3 rounded-xl text-center transition-all
                      ${badge.earned 
                        ? 'bg-skillup-yellow-light' 
                        : 'bg-muted opacity-50 grayscale'
                      }
                    `}
                  >
                    <span className="text-2xl mb-1">{badge.icon}</span>
                    <span className="text-xs font-medium text-foreground">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="gradient-bg rounded-2xl p-8 text-center animate-slide-up delay-300">
            <h2 className="text-xl md:text-2xl font-display font-bold text-primary-foreground mb-3">
              You're Making Great Progress! 🎉
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Keep learning to unlock more badges and get closer to your goal of becoming a {userData.selectedCareer?.title || 'Data Analyst'}
            </p>
            <Button 
              size="lg" 
              className="bg-card text-foreground hover:bg-card/90"
              onClick={() => navigate('/success')}
            >
              View Success Path
              <ArrowRight size={18} />
            </Button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
