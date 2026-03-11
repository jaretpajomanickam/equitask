import { useMemo } from 'react';
import { useEquitask } from '../../context/EquitaskContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Scale } from 'lucide-react';

export function FairnessScoreCard() {
  const { users, tasks } = useEquitask();

  const { score, reasons, state, color, bg } = useMemo(() => {
    let score = 100;
    const reasons: string[] = [];

    // 1. Balance of assigned story points
    const pointsByUser = users.map(user => {
      const activeTasks = tasks.filter(t => t.assigneeId === user.id && t.status !== 'Done');
      return activeTasks.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);
    });

    const maxPoints = Math.max(...pointsByUser);
    const minPoints = Math.min(...pointsByUser);
    const pointSpread = maxPoints - minPoints;
    
    // Penalize if someone is carrying significantly more points
    if (pointSpread > 5) {
      score -= Math.min(20, (pointSpread - 5) * 2);
      reasons.push('High variance in active story points currently assigned');
    }

    // 2. Overdue tasks penalty
    const overdueCount = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Done').length;
    if (overdueCount > 0) {
      score -= Math.min(15, overdueCount * 5);
      reasons.push(`${overdueCount} task(s) currently overdue`);
    }

    // 3. Unvoted assignments
    const unvotedAssignedCount = tasks.filter(t => t.assigneeId && !t.votingComplete).length;
    if (unvotedAssignedCount > 0) {
      score -= Math.min(15, unvotedAssignedCount * 5);
      reasons.push(`${unvotedAssignedCount} task(s) assigned without team consensus`);
    }

    // Determine descriptive state
    let state = 'Excellent';
    let color = 'text-emerald-500';
    let bg = 'bg-emerald-50';
    if (score < 85) {
      state = 'Good';
      color = 'text-blue-500';
      bg = 'bg-blue-50';
    }
    if (score < 70) {
      state = 'Needs Attention';
      color = 'text-warning';
      bg = 'bg-warning/10';
    }
    if (score < 50) {
      state = 'Imbalanced';
      color = 'text-destructive';
      bg = 'bg-destructive/10';
    }

    return { score, reasons, state, color, bg };
  }, [users, tasks]);

  return (
    <Card className="overflow-hidden flex flex-col h-full border-primary/20 bg-gradient-to-br from-white to-primary/5">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            Fairness Score
          </CardTitle>
          <div className="text-right">
            <span className="text-4xl font-bold tracking-tighter text-slate-800">{score}</span>
            <span className="text-slate-400 text-sm font-medium">/100</span>
          </div>
        </div>
        <CardDescription>A transparent measure of team equity</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        <div className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-semibold mb-4 w-fit ${bg} ${color}`}>
          {state} Workload
        </div>
        
        {reasons.length > 0 ? (
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">SCORE FACTORS:</p>
            <ul className="space-y-1.5">
              {reasons.map((reason, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                  <span className="text-destructive font-bold inline-block translate-y-px">-</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-xs text-slate-600 mt-auto bg-white/60 p-2 border border-emerald-100 rounded text-emerald-700">
            Workload is perfectly balanced and process is being followed.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
