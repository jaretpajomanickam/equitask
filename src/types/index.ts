export type Role = 'member' | 'admin';

export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
  role: Role;
  reliabilityScore: number;
}

export type TaskStatus = 'Backlog' | 'To Do' | 'In Progress' | 'Review' | 'Done';
export type Priority = 'Low' | 'Medium' | 'High';

export interface Vote {
  userId: string;
  storyPoints: number;
  timestamp: number;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  tags: string[];
  assigneeId?: string | null;
  dueDate: string; // ISO date string
  
  // Voting & Effort
  votes: Vote[];
  officialStoryPoints?: number | null;
  votingComplete: boolean;
  
  createdAt: number;
  updatedAt: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  teamName: string;
  createdAt: number;
}

export type NotificationType = 'vote_needed' | 'task_overdue' | 'task_assigned' | 'member_overloaded' | 'vote_disagreement' | 'deadline_approaching';

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  taskId?: string;
  isRead: boolean;
  createdAt: number;
}
