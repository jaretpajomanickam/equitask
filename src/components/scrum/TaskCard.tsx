import { Calendar, AlertCircle } from 'lucide-react';
import { Task } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { useEquitask } from '../../context/EquitaskContext';

interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const { users } = useEquitask();
  
  const assignee = task.assigneeId 
    ? users.find(u => u.id === task.assigneeId) 
    : null;

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Done';
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'destructive';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'default';
    }
  };

  return (
    <Card 
      onClick={() => onClick(task)}
      className="cursor-pointer hover:shadow-md transition-shadow hover:border-primary/30"
    >
      <CardContent className="p-4 flex flex-col gap-3">
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-wrap gap-1">
            <Badge variant={getPriorityColor(task.priority)} className="h-5 px-1.5 text-[10px]">
              {task.priority}
            </Badge>
            {task.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="h-5 px-1.5 text-[10px] bg-slate-100 text-slate-600 border-transparent">
                {tag}
              </Badge>
            ))}
          </div>
          <p className="text-xs font-medium text-slate-400">#{task.id}</p>
        </div>

        <div>
          <h4 className="font-medium text-sm leading-tight text-foreground group-hover:text-primary transition-colors">
            {task.title}
          </h4>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {task.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex items-center gap-2">
            {assignee ? (
              <Avatar src={assignee.avatarUrl} fallback={assignee.name[0]} size="sm" />
            ) : (
              <div className="h-6 w-6 rounded-full border border-dashed border-slate-300 flex items-center justify-center text-slate-400 bg-slate-50 text-[10px]">
                ?
              </div>
            )}
            
            {!task.votingComplete && (
              <Badge variant="outline" className="h-5 bg-blue-50 text-blue-700 border-blue-200 gap-1 pl-1 pr-1.5 font-normal text-[10px]">
                <AlertCircle className="h-3 w-3" />
                Voting Active
              </Badge>
            )}
          </div>

          <div className="flex items-center text-xs text-muted-foreground gap-3">
            {task.officialStoryPoints !== undefined && task.officialStoryPoints !== null && (
              <div className="flex items-center justify-center h-5 px-1.5 rounded-sm bg-primary/10 text-primary font-bold text-[10px]">
                {task.officialStoryPoints} pts
              </div>
            )}
            
            <div className={`flex items-center gap-1 ${isOverdue ? 'text-destructive font-medium' : ''}`}>
              {isOverdue ? <AlertCircle className="h-3 w-3" /> : <Calendar className="h-3 w-3" />}
              <span className="text-[10px]">
                {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
