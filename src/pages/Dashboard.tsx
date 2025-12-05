import React from 'react';
import { useApplications } from '@/contexts/ApplicationsContext';
import { useAuth } from '@/contexts/AuthContext';
import AnimatedPage from '@/components/AnimatedPage';
import StatCard from '@/components/StatCard';
import { FileText, Clock, CheckCircle, XCircle, User, Mail } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { applications } = useApplications();
  const { user } = useAuth();

  const stats = {
    total: applications.length,
    applied: applications.filter(app => app.status === 'Applied').length,
    interview: applications.filter(app => app.status === 'Interview Scheduled').length,
    selected: applications.filter(app => app.status === 'Selected').length,
    rejected: applications.filter(app => app.status === 'Rejected').length,
  };

  const recentApplications = applications
    .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
    .slice(0, 5);

  return (
    <AnimatedPage className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Dashboard</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>{user?.email}</span>
                <span className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-medium capitalize">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            title="Total Applications"
            value={stats.total}
            icon={FileText}
            variant="primary"
            delay={0}
          />
          <StatCard
            title="Applied"
            value={stats.applied}
            icon={Clock}
            variant="info"
            delay={0.1}
          />
          <StatCard
            title="Interview Scheduled"
            value={stats.interview}
            icon={Clock}
            variant="warning"
            delay={0.2}
          />
          <StatCard
            title="Selected"
            value={stats.selected}
            icon={CheckCircle}
            variant="success"
            delay={0.3}
          />
        </div>

        {/* Recent Applications */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-display text-xl font-semibold mb-6">Recent Applications</h2>
          
          {recentApplications.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No applications yet. Start by adding your first application!</p>
          ) : (
            <div className="space-y-4">
              {recentApplications.map((app, index) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-info/20 flex items-center justify-center">
                      <span className="font-display font-bold text-lg text-primary">
                        {app.companyName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold">{app.companyName}</h3>
                      <p className="text-sm text-muted-foreground">{app.jobTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground hidden sm:block">
                      {new Date(app.appliedDate).toLocaleDateString()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      app.status === 'Applied' ? 'status-applied' :
                      app.status === 'Interview Scheduled' ? 'status-interview' :
                      app.status === 'Selected' ? 'status-selected' :
                      'status-rejected'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Dashboard;
