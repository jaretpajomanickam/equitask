import { useMemo } from 'react';
import { useEquitask } from '../../context/EquitaskContext';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function WorkloadChart() {
  const { users, tasks } = useEquitask();

  const data = useMemo(() => {
    return users.map(user => {
      const activeTasks = tasks.filter(t => t.assigneeId === user.id && t.status !== 'Done');
      const completedTasks = tasks.filter(t => t.assigneeId === user.id && t.status === 'Done');
      
      const activePoints = activeTasks.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);
      const completedPoints = completedTasks.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);
      
      return {
        name: user.name,
        'Active Points': activePoints,
        'Completed Points': completedPoints,
        total: activePoints + completedPoints
      };
    });
  }, [users, tasks]);

  return (
    <Card className="col-span-1 border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-slate-800">Story Point Workload Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: '#F1F5F9'}} 
                contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="Completed Points" stackId="a" fill="#3B82F6" radius={[0, 0, 4, 4]} />
              <Bar dataKey="Active Points" stackId="a" fill="#93C5FD" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
