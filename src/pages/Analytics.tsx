import { useMemo } from 'react';
import { useEquitask } from '../context/EquitaskContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { calculateDisagreementLevel } from '../lib/voting';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  AreaChart, Area, Cell
} from 'recharts';
import { TrendingUp, Users, LayoutList } from 'lucide-react';

export function Analytics() {
  const { tasks } = useEquitask();

  // 1. Voting Agreement Chart
  const votingData = useMemo(() => {
    let high = 0, medium = 0, low = 0, unvoted = 0;
    
    tasks.forEach(task => {
      if (task.votes.length === 0) {
        unvoted++;
        return;
      }
      const level = calculateDisagreementLevel(task.votes);
      if (level === 'high') high++;
      else if (level === 'medium') medium++;
      else low++;
    });

    return [
      { name: 'Unanimous / Low Diff.', value: low, fill: '#10B981' }, // Emerald
      { name: 'Moderate Debate', value: medium, fill: '#F59E0B' }, // Amber
      { name: 'High Disagreement', value: high, fill: '#EF4444' }, // Rose
    ].filter(d => d.value > 0);
  }, [tasks]);

  // 2. Cumulative Progress Over Time (Mocked based on task dates)
  const progressData = useMemo(() => {
    // Collect all timestamps (created, updated/completed)
    const events = tasks.flatMap(t => {
      const e = [{ date: t.createdAt, type: 'created', id: t.id }];
      if (t.status === 'Done') e.push({ date: t.updatedAt, type: 'completed', id: t.id });
      return e;
    }).sort((a, b) => a.date - b.date);

    let total = 0;
    let completed = 0;
    const history: any[] = [];

    // Aggregate by day
    const dayMs = 24 * 60 * 60 * 1000;
    if (events.length > 0) {
      const startDay = Math.floor(events[0].date / dayMs) * dayMs;
      const endDay = Math.floor(Date.now() / dayMs) * dayMs;

      for (let day = startDay; day <= endDay; day += dayMs) {
        const dayEvents = events.filter(e => e.date >= day && e.date < day + dayMs);
        total += dayEvents.filter(e => e.type === 'created').length;
        completed += dayEvents.filter(e => e.type === 'completed').length;
        
        history.push({
          date: new Date(day).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
          Total: total,
          Completed: completed
        });
      }
    }
    return history;
  }, [tasks]);

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Team Analytics</h2>
        <p className="text-muted-foreground">Deep dive into project velocity, voting patterns, and burndown.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Progress Chart */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Project Burndown vs Scope
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                  <YAxis tickLine={false} axisLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="Total" stroke="#94A3B8" fillOpacity={0.1} fill="#94A3B8" />
                  <Area type="monotone" dataKey="Completed" stroke="#3B82F6" fillOpacity={0.2} fill="#3B82F6" activeDot={{r: 6}} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Voting Agreement */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-500" />
              Story Point Voting Agreement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={votingData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12}} width={120} />
                  <RechartsTooltip cursor={{fill: '#F8FAFC'}} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {votingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-4">
              High disagreement triggers system warnings to encourage team discussion.
            </p>
          </CardContent>
        </Card>

        {/* Priority Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <LayoutList className="h-5 w-5 text-amber-500" />
              Remaining Work Severity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* simple visual instead of heavy recharts for variation */}
            <div className="space-y-6 mt-4">
              {['High', 'Medium', 'Low'].map(priority => {
                const pTasks = tasks.filter(t => t.priority === priority && t.status !== 'Done');
                const totalActive = tasks.filter(t => t.status !== 'Done').length || 1;
                const percentage = Math.round((pTasks.length / totalActive) * 100);
                
                let colorClass = 'bg-slate-500';
                if (priority === 'High') colorClass = 'bg-destructive';
                if (priority === 'Medium') colorClass = 'bg-warning';
                if (priority === 'Low') colorClass = 'bg-emerald-500';

                return (
                  <div key={priority}>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-semibold text-slate-700">{priority} Priority</span>
                      <span className="text-sm font-bold text-slate-900">{pTasks.length} <span className="text-xs font-normal text-slate-500 ml-1">tasks</span></span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${colorClass} rounded-full transition-all`} style={{ width: `${percentage}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
