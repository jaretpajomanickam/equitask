import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Task, Project, AppNotification, Vote, TaskStatus } from '../types';
import { currentUser as initialCurrentUser, members, project as initialProject, initialTasks, initialNotifications } from '../data/mockData';
import { calculateAverageStoryPoints, getNearestFibonacci } from '../lib/voting';

interface EquitaskContextType {
  currentUser: User;
  users: User[];
  project: Project;
  tasks: Task[];
  notifications: AppNotification[];
  
  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'votes' | 'votingComplete' | 'officialStoryPoints'>) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  castVote: (taskId: string, userId: string, storyPoints: number) => void;
  closeVotingAndAssign: (taskId: string, assigneeId: string) => void;
  markNotificationRead: (notificationId: string) => void;
}

const EquitaskContext = createContext<EquitaskContextType | undefined>(undefined);

export function EquitaskProvider({ children }: { children: ReactNode }) {
  const [currentUser] = useState<User>(initialCurrentUser);
  const [users] = useState<User[]>(members);
  const [project] = useState<Project>(initialProject);
  
  // Try to load from local storage or use initial data
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('equitask_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });
  
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('equitask_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // Save changes to local storage
  useEffect(() => {
    localStorage.setItem('equitask_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('equitask_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addTask = (newTaskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'votes' | 'votingComplete' | 'officialStoryPoints'>) => {
    const now = Date.now();
    const newTask: Task = {
      ...newTaskData,
      id: `t${now}`, // simple id generation
      votes: [],
      votingComplete: false,
      createdAt: now,
      updatedAt: now
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status, updatedAt: Date.now() } : task
    ));
  };

  const castVote = (taskId: string, userId: string, storyPoints: number) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      
      const existingVoteIndex = task.votes.findIndex(v => v.userId === userId);
      let newVotes = [...task.votes];
      
      const newVote: Vote = { userId, storyPoints, timestamp: Date.now() };
      
      if (existingVoteIndex >= 0) {
        newVotes[existingVoteIndex] = newVote;
      } else {
        newVotes.push(newVote);
      }
      
      return {
        ...task,
        votes: newVotes,
        updatedAt: Date.now()
      };
    }));
  };

  const closeVotingAndAssign = (taskId: string, assigneeId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      
      const average = calculateAverageStoryPoints(task.votes);
      const official = getNearestFibonacci(average);
      
      return {
        ...task,
        assigneeId,
        officialStoryPoints: official,
        votingComplete: true,
        updatedAt: Date.now()
      };
    }));
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    ));
  };

  return (
    <EquitaskContext.Provider value={{
      currentUser,
      users,
      project,
      tasks,
      notifications,
      addTask,
      updateTaskStatus,
      castVote,
      closeVotingAndAssign,
      markNotificationRead
    }}>
      {children}
    </EquitaskContext.Provider>
  );
}

export function useEquitask() {
  const context = useContext(EquitaskContext);
  if (context === undefined) {
    throw new Error('useEquitask must be used within an EquitaskProvider');
  }
  return context;
}
