import { useState, useEffect } from 'react';
import { X, Calendar, AlertCircle, MessageSquare, Tag, CheckCircle2, User as UserIcon } from 'lucide-react';
import { Task, TaskStatus } from '../../types';
import { useEquitask } from '../../context/EquitaskContext';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { VotingPanel } from './VotingPanel';
import { RecommendationPanel } from './RecommendationPanel';

interface TaskDetailModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
}

export function TaskDetailModal({ task, isOpen, onClose }: TaskDetailModalProps) {
  const { users, currentUser, updateTaskStatus } = useEquitask();
  const [localStatus, setLocalStatus] = useState<TaskStatus>(task.status);
  
  useEffect(() => {
    setLocalStatus(task.status);
  }, [task.status]);

  if (!isOpen) return null;

  const assignee = task.assigneeId 
    ? users.find(u => u.id === task.assigneeId) 
    : null;

  const handleStatusChange = (newStatus: TaskStatus) => {
    setLocalStatus(newStatus);
    updateTaskStatus(task.id, newStatus);
  };

  const statusOptions: TaskStatus[] = ['Backlog', 'To Do', 'In Progress', 'Review', 'Done'];
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'destructive';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'default';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
      <div 
        className="bg-background rounded-xl shadow-2xl w-full max-w-4xl mx-auto flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between sticky top-0 bg-background z-10">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">#{task.id}</span>
            <select 
              className="text-sm border-none bg-muted/50 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-primary cursor-pointer font-medium"
              value={localStatus}
              onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            {task.status === 'Done' && (
              <Badge variant="success" className="gap-1 px-2 pointer-events-none">
                <CheckCircle2 className="h-3 w-3" /> Completed
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-muted">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-8">
          {/* Main Column */}
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{task.title}</h2>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge variant={getPriorityColor(task.priority)} className="px-2.5 py-1">
                  {task.priority} Priority
                </Badge>
                
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <div className="flex gap-1.5">
                    {task.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-600 border-none font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  Description
                </h3>
                <div className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg border leading-relaxed">
                  {task.description}
                  {task.description.length < 50 && (
                    <span className="text-slate-400 italic block mt-2">No additional description provided.</span>
                  )}
                </div>
              </div>
            </div>

            {/* Voting Component */}
            <VotingPanel task={task} />

            {/* Comments Mockup */}
            <div className="pt-4 border-t">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Comments
              </h3>
              
              <div className="bg-slate-50 border rounded-lg p-3 flex gap-3 mb-6">
                <Avatar src={currentUser.avatarUrl} fallback={currentUser.name[0]} size="sm" />
                <div className="flex-1">
                  <textarea 
                    className="w-full bg-transparent border-none focus:ring-0 resize-none text-sm p-1" 
                    placeholder="Add a comment..." 
                    rows={2}
                  />
                  <div className="flex justify-end mt-2">
                    <Button size="sm" variant="secondary">Comment</Button>
                  </div>
                </div>
              </div>

              <div className="text-center py-6 text-sm text-muted-foreground">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 text-slate-200" />
                No comments yet. Start the conversation!
              </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="w-full md:w-72 space-y-6 shrink-0">
            {/* Assignee Box */}
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Assignee</h4>
              
              {assignee ? (
                <div className="flex items-center gap-3">
                  <Avatar src={assignee.avatarUrl} fallback={assignee.name[0]} size="md" />
                  <div>
                    <p className="font-medium text-sm text-foreground">{assignee.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{assignee.role}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 text-slate-500">
                  <div className="h-10 w-10 rounded-full border border-dashed border-slate-300 flex items-center justify-center bg-white">
                    <UserIcon className="h-5 w-5 text-slate-400" />
                  </div>
                  <span className="text-sm">Unassigned</span>
                </div>
              )}
            </div>

            {/* Meta details */}
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Due Date</h4>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Calendar className="h-4 w-4 text-primary w-5 shrink-0" />
                  {new Date(task.dueDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Official Effort</h4>
                {task.officialStoryPoints !== undefined && task.officialStoryPoints !== null ? (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center h-8 w-8 rounded-md bg-primary/10 text-primary font-bold text-lg">
                      {task.officialStoryPoints}
                    </span>
                    <span className="text-sm font-medium text-slate-600">Story Points</span>
                  </div>
                ) : (
                  <span className="text-sm text-slate-500 italic flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-warning" />
                    Pending Team Vote
                  </span>
                )}
              </div>
            </div>

            {/* AI Recommendation Panel */}
            <RecommendationPanel task={task} />
          </div>
        </div>
      </div>
    </div>
  );
}
