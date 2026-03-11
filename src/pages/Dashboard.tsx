import { useMemo } from 'react';
import { useEquitask } from '../context/EquitaskContext';
import { SummaryCard } from '../components/dashboard/SummaryCard';
import { FairnessScoreCard } from '../components/dashboard/FairnessScoreCard';
import { WorkloadChart } from '../components/dashboard/WorkloadChart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { CheckCircle2, Clock, AlertCircle, TrendingUp, Users } from 'lucide-react';

export function Dashboard() {
  const { tasks, users, project } = useEquitask();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Done').length;
    const pendingVotes = tasks.filter(t => !t.votingComplete).length;
    const overdue = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Done').length;
    
    return { total, completed, pendingVotes, overdue };
  }, [tasks]);

  const recentActivity = useMemo(() => {
    // A fake activity feed based on task updates
    return [...tasks]
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, 5)
      .map(t => {
        let action = 'updated';
        let icon = <Clock className="h-4 w-4 text-slate-400" />;
        
        if (t.status === 'Done') {
          action = 'completed';
          icon = <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
        } else if (t.votingComplete && t.assigneeId) {
          action = 'assigned';
          icon = <Users className="h-4 w-4 text-blue-500" />;
        } else if (!t.votingComplete) {
          action = 'created for voting';
          icon = <TrendingUp className="h-4 w-4 text-primary" />;
        }
        
        const user = t.assigneeId ? users.find(u => u.id === t.assigneeId) : null;
        
        return {
          id: t.id,
          taskName: t.title,
          action,
          user: user?.name || 'System',
          time: new Date(t.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          icon
        };
      });
  }, [tasks, users]);

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Team Dashboard</h2>
        <p className="text-muted-foreground">{project.description}</p>
      </div>

      {/* Summary Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard 
          title="Total Tasks" 
          value={stats.total} 
          icon={<Clock className="h-4 w-4" />} 
          trend={{ value: 12, label: 'from last week', positive: true }}
        />
        <SummaryCard 
          title="Completed" 
          value={stats.completed} 
          icon={<CheckCircle2 className="h-4 w-4" />}
          subtitle={`${Math.round((stats.completed / stats.total) * 100)}% completion rate`}
        />
        <SummaryCard 
          title="Pending Votes" 
          value={stats.pendingVotes} 
          icon={<Users className="h-4 w-4" />}
          subtitle="Tasks waiting for estimation"
        />
        <SummaryCard 
          title="Overdue Tasks" 
          value={stats.overdue} 
          icon={<AlertCircle className="h-4 w-4 text-destructive" />}
          trend={{ value: 5, label: 'increase', positive: false }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Main analytical elements */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <FairnessScoreCard />
          <WorkloadChart />
        </div>

        {/* Sidebar elements */}
        <div className="flex flex-col gap-6 lg:col-span-3">
          {/* Recent Activity */}
          <Card className="flex-1">
            <CardHeader>
              <CardTitle className="text-base">Recent Activity</CardTitle>
              <CardDescription>Latest changes across the team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-0.5 bg-slate-100 p-1.5 rounded-full border border-slate-200">
                      {activity.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.user} <span className="font-normal text-muted-foreground">{activity.action}</span>
                      </p>
                      <p className="text-sm text-foreground">
                        {activity.taskName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Today at {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Member Snapshot */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Team Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map(user => {
                  const activeCount = tasks.filter(t => t.assigneeId === user.id && t.status !== 'Done').length;
                  return (
                    <div key={user.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar src={user.avatarUrl} fallback={user.name[0]} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.role}</p>
                        </div>
                      </div>
                      <Badge variant={activeCount > 3 ? 'warning' : 'secondary'} className="font-normal text-xs">
                        {activeCount} active
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
