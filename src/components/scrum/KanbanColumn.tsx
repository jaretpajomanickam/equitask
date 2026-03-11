import { Task, TaskStatus } from '../../types';
import { TaskCard } from './TaskCard';

interface KanbanColumnProps {
  title: TaskStatus;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function KanbanColumn({ title, tasks, onTaskClick }: KanbanColumnProps) {
  const getColumnColor = (status: TaskStatus) => {
    switch (status) {
      case 'Backlog': return 'border-t-slate-400';
      case 'To Do': return 'border-t-blue-400';
      case 'In Progress': return 'border-t-amber-400';
      case 'Review': return 'border-t-purple-400';
      case 'Done': return 'border-t-emerald-400';
      default: return 'border-t-slate-400';
    }
  };

  return (
    <div className="flex flex-col w-72 shrink-0 bg-slate-50/50 rounded-xl h-full border border-slate-200/60 overflow-hidden">
      <div className={`p-3 bg-slate-100 border-b border-t-4 ${getColumnColor(title)}`}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-slate-700">{title}</h3>
          <span className="bg-slate-200 text-slate-600 text-xs font-medium py-0.5 px-2 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3 min-h-[150px]">
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onClick={onTaskClick}
          />
        ))}
        {tasks.length === 0 && (
          <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg text-slate-400 text-sm p-4 text-center">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}
