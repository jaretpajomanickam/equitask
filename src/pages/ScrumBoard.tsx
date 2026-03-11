import { useState, useMemo } from 'react';
import { useEquitask } from '../context/EquitaskContext';
import { KanbanColumn } from '../components/scrum/KanbanColumn';
import { TaskDetailModal } from '../components/scrum/TaskDetailModal';
import { Task, TaskStatus } from '../types';
import { Button } from '../components/ui/Button';
import { Plus, Filter } from 'lucide-react';

const COLUMNS: TaskStatus[] = ['Backlog', 'To Do', 'In Progress', 'Review', 'Done'];

export function ScrumBoard() {
  const { tasks } = useEquitask();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Group tasks by status
  const tasksByStatus = useMemo(() => {
    const acc = COLUMNS.reduce((map, status) => {
      map[status] = [];
      return map;
    }, {} as Record<TaskStatus, Task[]>);

    tasks.forEach(task => {
      // Safety check in case a task has an invalid status
      if (acc[task.status]) {
        acc[task.status].push(task);
      } else {
        acc['Backlog'].push(task);
      }
    });

    // Sort by priority (High -> Medium -> Low) within each column
    const priorityOrder = { High: 0, Medium: 1, Low: 2 };
    
    Object.keys(acc).forEach(key => {
      acc[key as TaskStatus].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    });

    return acc;
  }, [tasks]);

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Scrum Board</h2>
          <p className="text-muted-foreground">Manage tasks, vote on effort, and track progress.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Task
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-max pb-2">
          {COLUMNS.map(status => (
            <KanbanColumn 
              key={status}
              title={status}
              tasks={tasksByStatus[status]}
              onTaskClick={setSelectedTask}
            />
          ))}
        </div>
      </div>

      {selectedTask && (
        <TaskDetailModal 
          task={selectedTask} 
          isOpen={!!selectedTask} 
          onClose={() => setSelectedTask(null)} 
        />
      )}
    </div>
  );
}
