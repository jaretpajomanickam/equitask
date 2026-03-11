import { useMemo } from 'react';
import { useEquitask } from '../context/EquitaskContext';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { AlertCircle } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip } from 'recharts';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function MemberOverview() {
  const { users, tasks } = useEquitask();

  // Aggregate user stats
  const memberStats = useMemo(() => {
    return users.map(user => {
      const allAssigned = tasks.filter(t => t.assigneeId === user.id);
      const completed = allAssigned.filter(t => t.status === 'Done');
      const active = allAssigned.filter(t => t.status !== 'Done');
      const overdue = active.filter(t => new Date(t.dueDate) < new Date());
      
      const totalPoints = allAssigned.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);
      const completedPoints = completed.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);
      const activePoints = active.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);

      const statusDistribution = [
        { name: 'To Do', value: active.filter(t => t.status === 'To Do' || t.status === 'Backlog').length },
        { name: 'In Progress', value: active.filter(t => t.status === 'In Progress').length },
        { name: 'Review', value: active.filter(t => t.status === 'Review').length },
        { name: 'Done', value: completed.length },
      ].filter(d => d.value > 0);

      return {
        user,
        stats: { allAssigned, completed, active, overdue },
        points: { totalPoints, completedPoints, activePoints },
        statusDistribution
      };
    });
  }, [users, tasks]);

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Team Overview</h2>
        <p className="text-muted-foreground">Individual workload profiles and contribution metrics.</p>
      </div>

      <div className="grid gap-6">
        {memberStats.map(({ user, stats, points, statusDistribution }) => (
          <Card key={user.id} className="overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Profile Column */}
              <div className="md:w-64 bg-slate-50 p-6 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col items-center justify-center text-center">
                <Avatar src={user.avatarUrl} fallback={user.name[0]} size="xl" className="mb-4 shadow-sm" />
                <h3 className="font-bold text-lg text-slate-900">{user.name}</h3>
                <p className="text-sm text-muted-foreground capitalize mb-4">{user.role}</p>
                <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-100 w-full text-left">
                  <p className="text-xs text-slate-500 font-semibold mb-1 uppercase">Reliability Score</p>
                  <div className="flex items-end gap-2 text-emerald-600 font-bold text-xl">
                    {user.reliabilityScore}%
                  </div>
                </div>
              </div>

              {/* Stats Column */}
              <div className="flex-1 p-6 grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold mb-3 border-b pb-2">Workload Summary</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-3 rounded-lg border">
                        <p className="text-xs text-slate-500 mb-1">Active Points</p>
                        <p className="text-xl font-bold">{points.activePoints}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-lg border">
                        <p className="text-xs text-slate-500 mb-1 flex gap-1 items-center">
                          {stats.overdue.length > 0 && <AlertCircle className="h-3 w-3 text-destructive" />}
                          Overdue Tasks
                        </p>
                        <p className={`text-xl font-bold ${stats.overdue.length > 0 ? 'text-destructive' : ''}`}>
                          {stats.overdue.length}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold mb-3 border-b pb-2">Active Tasks ({stats.active.length})</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                      {stats.active.length > 0 ? (
                        stats.active.map(t => (
                          <div key={t.id} className="flex items-center justify-between text-sm hover:bg-slate-50 p-1.5 rounded">
                            <span className="truncate pr-2 font-medium">{t.title}</span>
                            <Badge variant={t.priority === 'High' ? 'destructive' : 'secondary'} className="text-[10px] shrink-0">
                              {t.officialStoryPoints} pts
                            </Badge>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-400 italic">No active tasks</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="h-full min-h-[200px] flex flex-col">
                  <h4 className="text-sm font-semibold mb-3 border-b pb-2">Task Distribution</h4>
                  <div className="flex-1 relative">
                    {statusDistribution.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={statusDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                            nameKey="name"
                          >
                            {statusDistribution.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <RechartsTooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm italic">
                        No task data available
                      </div>
                    )}
                    
                    {/* Centered text for Pie Chart */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-2xl font-bold text-slate-700">{stats.allAssigned.length}</span>
                      <span className="text-[10px] text-slate-500 font-semibold uppercase">Tasks</span>
                    </div>
                  </div>
                  
                  {/* Legend below chart */}
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                    {statusDistribution.map((entry, index) => (
                      <div key={entry.name} className="flex items-center gap-1.5">
                        <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                        <span className="text-xs text-slate-600 font-medium">{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
