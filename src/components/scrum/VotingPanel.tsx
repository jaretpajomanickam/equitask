import { useState } from 'react';
import { useEquitask } from '../../context/EquitaskContext';
import { Task } from '../../types';
import { calculateAverageStoryPoints, SORTED_STORY_POINTS, calculateDisagreementLevel, getDisagreementWarning } from '../../lib/voting';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { CheckCircle2, Info, Users, AlertTriangle, Clock } from 'lucide-react';

interface VotingPanelProps {
  task: Task;
}

export function VotingPanel({ task }: VotingPanelProps) {
  const { currentUser, users, castVote } = useEquitask();
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  const currentUserVote = task.votes.find(v => v.userId === currentUser.id);
  const totalVotes = task.votes.length;
  const allVoted = totalVotes === users.length;
  const currentAverage = calculateAverageStoryPoints(task.votes);
  
  const disagreementLevel = calculateDisagreementLevel(task.votes);
  const disagreementWarning = getDisagreementWarning(disagreementLevel);

  const handleVoteSubmit = () => {
    if (selectedPoint !== null) {
      castVote(task.id, currentUser.id, selectedPoint);
      setSelectedPoint(null);
    }
  };

  // Render for completed voting state
  if (task.votingComplete) {
    return (
      <div className="bg-slate-50 border rounded-xl p-5 w-full">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Voting Completed
          </h3>
          <Badge variant="success" className="bg-emerald-100 text-emerald-800 border-emerald-200">
            {task.officialStoryPoints} Story Points
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {users.map(user => {
            const userVote = task.votes.find(v => v.userId === user.id);
            return (
              <div key={user.id} className="bg-white border rounded-lg p-2 flex items-center gap-2">
                <Avatar src={user.avatarUrl} fallback={user.name[0]} size="sm" className="h-6 w-6" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{user.name}</p>
                </div>
                {userVote ? (
                  <span className="font-bold text-sm text-primary w-5 text-center">{userVote.storyPoints}</span>
                ) : (
                  <span className="text-xs text-slate-400 italic">None</span>
                )}
              </div>
            );
          })}
        </div>

        {disagreementLevel === 'high' && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-lg p-3 flex gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <p>
              <strong>High Disagreement Alert:</strong> Team estimates varied significantly prior to assignment. 
              The system averaged the votes to {currentAverage}, rounding to {task.officialStoryPoints}.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5 w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg flex items-center gap-2 text-blue-900">
          <Users className="h-5 w-5 text-blue-600" />
          Story Point Estimation
        </h3>
        <Badge variant="outline" className="bg-white text-blue-700 border-blue-200">
          {totalVotes} / {users.length} Voted
        </Badge>
      </div>

      <div className="mb-6 bg-white border border-blue-100 rounded-lg p-4">
        <h4 className="text-sm font-medium text-slate-700 mb-3">Your Estimate</h4>
        <div className="flex flex-wrap gap-2 mb-4">
          {SORTED_STORY_POINTS.map(point => (
            <button
              key={point}
              onClick={() => setSelectedPoint(point)}
              className={`h-10 w-12 rounded-lg font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 ${
                (selectedPoint === point) || (currentUserVote?.storyPoints === point && selectedPoint === null)
                  ? 'bg-primary text-white shadow-md transform scale-105'
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 hover:border-slate-300'
              }`}
            >
              {point}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5" />
            {currentUserVote ? 'Vote recorded. You can change it.' : 'Select a value and submit.'}
          </span>
          <Button 
            onClick={handleVoteSubmit} 
            disabled={selectedPoint === null || (currentUserVote?.storyPoints === selectedPoint)}
            size="sm"
          >
            {currentUserVote ? 'Update Vote' : 'Submit Vote'}
          </Button>
        </div>
      </div>

      {totalVotes > 0 && (
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center justify-between">
            <span>Team Progress</span>
            {totalVotes > 1 && (
              <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold">
                Avg: {currentAverage}
              </span>
            )}
          </h4>
          
          <div className="flex flex-col gap-2">
            {users.map(user => {
              const userVote = task.votes.find(v => v.userId === user.id);
              return (
                <div key={user.id} className="flex items-center justify-between bg-white/60 p-2 rounded-md border border-blue-50">
                  <div className="flex items-center gap-3">
                    <Avatar src={user.avatarUrl} fallback={user.name[0]} size="sm" />
                    <span className="text-sm font-medium">{user.name}</span>
                    {user.id === currentUser.id && <span className="text-xs text-slate-400 font-normal">(You)</span>}
                  </div>
                  
                  {userVote ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-emerald-600 font-medium bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Voted
                      </span>
                      {allVoted && <span className="font-bold text-slate-700 w-6 text-center">{userVote.storyPoints}</span>}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Pending
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {allVoted && disagreementWarning && (
            <div className={`mt-4 p-3 rounded-lg text-sm border flex gap-2 ${
              disagreementLevel === 'high' ? 'bg-destructive/10 border-destructive/20 text-destructive-foreground' : 'bg-warning/10 border-warning/20 text-warning-foreground'
            }`}>
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold mb-1">Voting Disagreement Detected</p>
                <p className="text-xs opacity-90">{disagreementWarning}</p>
                <p className="text-xs mt-2 font-medium">System suggests converting avg {currentAverage} to {calculateAverageStoryPoints(task.votes)} pts.</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
