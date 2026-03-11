import { Project, Task, User, AppNotification } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Moin',
  role: 'admin',
  reliabilityScore: 95,
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Moin&backgroundColor=e2e8f0',
};

export const members: User[] = [
  currentUser,
  {
    id: 'u2',
    name: 'Peter',
    role: 'member',
    reliabilityScore: 88,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Peter&backgroundColor=e2e8f0',
  },
  {
    id: 'u3',
    name: 'James',
    role: 'member',
    reliabilityScore: 92,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James&backgroundColor=e2e8f0',
  },
  {
    id: 'u4',
    name: 'Jaret',
    role: 'member',
    reliabilityScore: 75,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jaret&backgroundColor=e2e8f0',
  }
];

export const project: Project = {
  id: 'p1',
  name: 'Equitask Student Collaboration Platform',
  description: 'Building a prototype for a fair group work management system',
  teamName: 'Team Equitask Alpha',
  createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
};

const now = Date.now();
const dayMs = 24 * 60 * 60 * 1000;

export const initialTasks: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Set up Vite project shell',
    description: 'Initial boilerplate, dependencies, and Tailwind configuration.',
    status: 'Done',
    priority: 'High',
    tags: ['infrastructure', 'setup'],
    assigneeId: 'u1', // Moin
    dueDate: new Date(now - 5 * dayMs).toISOString(),
    votes: [
      { userId: 'u1', storyPoints: 2, timestamp: now - 10 * dayMs },
      { userId: 'u2', storyPoints: 3, timestamp: now - 9 * dayMs },
      { userId: 'u3', storyPoints: 2, timestamp: now - 9 * dayMs },
      { userId: 'u4', storyPoints: 2, timestamp: now - 8 * dayMs }
    ],
    officialStoryPoints: 2,
    votingComplete: true,
    createdAt: now - 10 * dayMs,
    updatedAt: now - 5 * dayMs
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Design landing page',
    description: 'Create a polished hero section with value proposition.',
    status: 'Done',
    priority: 'Medium',
    tags: ['design', 'marketing'],
    assigneeId: 'u2', // Peter
    dueDate: new Date(now - 2 * dayMs).toISOString(),
    votes: [
      { userId: 'u1', storyPoints: 5, timestamp: now - 8 * dayMs },
      { userId: 'u2', storyPoints: 5, timestamp: now - 8 * dayMs },
      { userId: 'u3', storyPoints: 3, timestamp: now - 7 * dayMs },
      { userId: 'u4', storyPoints: 5, timestamp: now - 7 * dayMs }
    ],
    officialStoryPoints: 5,
    votingComplete: true,
    createdAt: now - 9 * dayMs,
    updatedAt: now - 2 * dayMs
  },
  {
    id: 't3',
    projectId: 'p1',
    title: 'Build sign in flow mockup',
    description: 'Fake login screen that routes into the main app.',
    status: 'Review',
    priority: 'Medium',
    tags: ['auth', 'frontend'],
    assigneeId: 'u3', // James
    dueDate: new Date(now + 1 * dayMs).toISOString(),
    votes: [
      { userId: 'u1', storyPoints: 3, timestamp: now - 6 * dayMs },
      { userId: 'u2', storyPoints: 3, timestamp: now - 6 * dayMs },
      { userId: 'u3', storyPoints: 2, timestamp: now - 5 * dayMs },
      { userId: 'u4', storyPoints: 3, timestamp: now - 5 * dayMs }
    ],
    officialStoryPoints: 3,
    votingComplete: true,
    createdAt: now - 7 * dayMs,
    updatedAt: now - 1 * dayMs
  },
  {
    id: 't4',
    projectId: 'p1',
    title: 'Create scrum board UI',
    description: 'Kanban board with drag and drop capabilities.',
    status: 'In Progress',
    priority: 'High',
    tags: ['frontend', 'core-feature'],
    assigneeId: 'u4', // Jaret (Slightly overloaded and this task has disagreement)
    dueDate: new Date(now - 1 * dayMs).toISOString(), // Overdue
    votes: [
      { userId: 'u1', storyPoints: 8, timestamp: now - 5 * dayMs }, // Moin 8
      { userId: 'u2', storyPoints: 5, timestamp: now - 5 * dayMs }, // Peter 5
      { userId: 'u3', storyPoints: 5, timestamp: now - 4 * dayMs }, // James 5
      { userId: 'u4', storyPoints: 8, timestamp: now - 4 * dayMs }  // Jaret 8
    ],
    officialStoryPoints: 7, // Rounded representation of 6.5
    votingComplete: true,
    createdAt: now - 6 * dayMs,
    updatedAt: now - 2 * dayMs
  },
  {
    id: 't5',
    projectId: 'p1',
    title: 'Implement story point voting modal',
    description: 'The core interface for assigning story points fairly.',
    status: 'In Progress',
    priority: 'High',
    tags: ['frontend', 'voting'],
    assigneeId: 'u1', // Moin
    dueDate: new Date(now + 3 * dayMs).toISOString(),
    votes: [
      { userId: 'u1', storyPoints: 5, timestamp: now - 4 * dayMs },
      { userId: 'u2', storyPoints: 5, timestamp: now - 3 * dayMs },
      { userId: 'u3', storyPoints: 5, timestamp: now - 3 * dayMs },
      { userId: 'u4', storyPoints: 5, timestamp: now - 3 * dayMs }
    ],
    officialStoryPoints: 5,
    votingComplete: true,
    createdAt: now - 5 * dayMs,
    updatedAt: now - 1 * dayMs
  },
  {
    id: 't6',
    projectId: 'p1',
    title: 'Build member overview page',
    description: 'Profile page highlighting individual workload and stats.',
    status: 'To Do',
    priority: 'Medium',
    tags: ['frontend', 'analytics'],
    assigneeId: 'u2', // Peter
    dueDate: new Date(now + 5 * dayMs).toISOString(),
    votes: [
      { userId: 'u1', storyPoints: 8, timestamp: now - 3 * dayMs },
      { userId: 'u2', storyPoints: 5, timestamp: now - 3 * dayMs },
      { userId: 'u3', storyPoints: 5, timestamp: now - 2 * dayMs },
      { userId: 'u4', storyPoints: 5, timestamp: now - 2 * dayMs }
    ],
    officialStoryPoints: 5,
    votingComplete: true,
    createdAt: now - 4 * dayMs,
    updatedAt: now - 2 * dayMs
  },
  {
    id: 't7',
    projectId: 'p1',
    title: 'Add workload charts',
    description: 'Integrate Recharts to show assigned effort visually.',
    status: 'Backlog',
    priority: 'Medium',
    tags: ['charts', 'analytics'],
    assigneeId: null,
    dueDate: new Date(now + 7 * dayMs).toISOString(),
    votes: [
      { userId: 'u1', storyPoints: 5, timestamp: now - 1 * dayMs }
      // Partial voting
    ],
    officialStoryPoints: null,
    votingComplete: false,
    createdAt: now - 3 * dayMs,
    updatedAt: now - 1 * dayMs
  },
  {
    id: 't8',
    projectId: 'p1',
    title: 'Build analytics dashboard',
    description: 'Centralised team analytics and progress tracking.',
    status: 'Backlog',
    priority: 'High',
    tags: ['analytics', 'dashboard'],
    assigneeId: null,
    dueDate: new Date(now + 10 * dayMs).toISOString(),
    votes: [],
    officialStoryPoints: null,
    votingComplete: false,
    createdAt: now - 2 * dayMs,
    updatedAt: now - 2 * dayMs
  },
  {
    id: 't9',
    projectId: 'p1',
    title: 'Add fairness score logic',
    description: 'Implement the algorithm that calculates team fairness.',
    status: 'Backlog',
    priority: 'High',
    tags: ['backend-mock', 'core-logic'],
    assigneeId: null,
    dueDate: new Date(now + 8 * dayMs).toISOString(),
    votes: [],
    officialStoryPoints: null,
    votingComplete: false,
    createdAt: now - 1 * dayMs,
    updatedAt: now - 1 * dayMs
  },
  {
    id: 't10',
    projectId: 'p1',
    title: 'Create notification centre',
    description: 'A drop-down to show system events and alerts.',
    status: 'Backlog',
    priority: 'Low',
    tags: ['frontend', 'ui'],
    assigneeId: null,
    dueDate: new Date(now + 12 * dayMs).toISOString(),
    votes: [],
    officialStoryPoints: null,
    votingComplete: false,
    createdAt: now - 1 * dayMs,
    updatedAt: now - 1 * dayMs
  },
  {
    id: 't11',
    projectId: 'p1',
    title: 'Demo testing and polish',
    description: 'Ensure interactions feel realistic and state persists if needed.',
    status: 'Backlog',
    priority: 'High',
    tags: ['qa', 'polish'],
    assigneeId: null,
    dueDate: new Date(now + 14 * dayMs).toISOString(),
    votes: [],
    officialStoryPoints: null,
    votingComplete: false,
    createdAt: now,
    updatedAt: now
  },
  {
    id: 't12',
    projectId: 'p1',
    title: 'Final review and walkthrough prep',
    description: 'Prepare talking points for the university demo.',
    status: 'Backlog',
    priority: 'Medium',
    tags: ['presentation'],
    assigneeId: null,
    dueDate: new Date(now + 15 * dayMs).toISOString(),
    votes: [],
    officialStoryPoints: null,
    votingComplete: false,
    createdAt: now,
    updatedAt: now
  }
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'n1',
    userId: 'u1',
    type: 'vote_needed',
    title: 'Vote Required',
    message: 'Please estimate "Add workload charts"',
    taskId: 't7',
    isRead: false,
    createdAt: now - 1000 * 60 * 30
  },
  {
    id: 'n2',
    userId: 'u1',
    type: 'task_overdue',
    title: 'Task Overdue',
    message: '"Create scrum board UI" is overdue by Jaret',
    taskId: 't4',
    isRead: false,
    createdAt: now - 1000 * 60 * 60 * 5
  },
  {
    id: 'n3',
    userId: 'u1',
    type: 'vote_disagreement',
    title: 'Voting Disagreement',
    message: 'Team differs heavily on "Create scrum board UI" (Score spread: 3)',
    taskId: 't4',
    isRead: true,
    createdAt: now - 1000 * 60 * 60 * 48
  }
];
