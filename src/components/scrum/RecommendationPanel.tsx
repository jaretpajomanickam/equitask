import { useMemo } from 'react';
import { TrendingUp, UserCheck } from 'lucide-react';
import { Task } from '../../types';
import { useEquitask } from '../../context/EquitaskContext';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';

interface RecommendationPanelProps {
  task: Task;
}

export function RecommendationPanel({ task }: RecommendationPanelProps) {
  const { users, tasks, closeVotingAndAssign } = useEquitask();

  // If already assigned, this panel isn't necessary
  if (task.assigneeId) return null;
  // If haven't finished voting, we can't recommend fairly yet
  if (!task.votingComplete) return null;

  // Extremely basic recommendation logic based on current workload and points
  const recommendation = useMemo(() => {
    const userWorkloads = users.map(user => {
      const activeTasks = tasks.filter(t => t.assigneeId === user.id && t.status !== 'Done');
      const totalPoints = activeTasks.reduce((sum, t) => sum + (t.officialStoryPoints || 0), 0);
      return {
        user,
        activeCount: activeTasks.length,
        totalPoints
      };
    });

    // Sort to find the member with the lowest current point load
    userWorkloads.sort((a, b) => {
      if (a.totalPoints !== b.totalPoints) return a.totalPoints - b.totalPoints;
      return a.activeCount - b.activeCount; // Tie breaker
    });

    return userWorkloads[0];
  }, [users, tasks]);

  if (!recommendation) return null;

  return (
    <div className="bg-primary/5 rounded-xl p-4 border border-primary/20 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <TrendingUp className="h-24 w-24 text-primary" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-3">
          <UserCheck className="h-4 w-4" />
          Fair Assignment Pick
        </div>
        
        <div className="bg-white rounded-lg p-3 shadow-sm border border-primary/10 mb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar src={recommendation.user.avatarUrl} fallback={recommendation.user.name[0]} size="sm" />
            <div>
              <p className="font-semibold text-sm">{recommendation.user.name}</p>
              <p className="text-xs text-muted-foreground">{recommendation.totalPoints} pts active</p>
            </div>
          </div>
          
          <Button 
            size="sm" 
            className="h-8 shadow-sm"
            onClick={() => closeVotingAndAssign(task.id, recommendation.user.id)}
          >
            Assign
          </Button>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Recommended for <span className="font-semibold">{recommendation.user.name}</span> because their current workload is lower ({recommendation.totalPoints} pts), active task count is manageable, and they have the capacity for a {task.officialStoryPoints} pt task.
        </p>
      </div>
    </div>
  );
}
