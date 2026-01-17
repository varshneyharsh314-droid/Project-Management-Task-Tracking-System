import type { User, Project, Task } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

export const MOCK_USER: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: userAvatar?.imageUrl || '',
  role: 'Admin',
};

const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website to improve user experience and refresh the brand identity.',
    startDate: '2024-05-01T00:00:00.000Z',
    endDate: '2024-08-30T00:00:00.000Z',
    status: 'Active',
  },
  {
    id: 'proj-2',
    name: 'Mobile App Launch',
    description: 'Develop and launch a new mobile application for iOS and Android platforms.',
    startDate: '2024-06-15T00:00:00.000Z',
    endDate: '2024-11-01T00:00:00.000Z',
    status: 'Active',
  },
  {
    id: 'proj-3',
    name: 'Q2 Marketing Campaign',
    description: 'Plan and execute the marketing campaign for the second quarter.',
    startDate: '2024-04-01T00:00:00.000Z',
    endDate: '2024-06-30T00:00:00.000Z',
    status: 'Completed',
  },
];

const MOCK_TASKS: Task[] = [
  // Project 1 Tasks
  {
    id: 'task-1',
    projectId: 'proj-1',
    title: 'Design new homepage mockups',
    description: 'Create high-fidelity mockups for the new homepage design in Figma.',
    status: 'Done',
    priority: 'High',
    deadline: '2024-05-20T00:00:00.000Z',
    subTasks: [
      { id: 'sub-1-1', title: 'Wireframe layout', isCompleted: true },
      { id: 'sub-1-2', title: 'Select color palette', isCompleted: true },
      { id: 'sub-1-3', title: 'Design component library', isCompleted: true },
    ],
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    title: 'Develop the landing page',
    description: 'Code the main landing page using Next.js and Tailwind CSS.',
    status: 'In-Progress',
    priority: 'High',
    deadline: '2024-06-15T00:00:00.000Z',
    subTasks: [
      { id: 'sub-2-1', title: 'Setup project structure', isCompleted: true },
      { id: 'sub-2-2', title: 'Implement header and footer', isCompleted: true },
      { id: 'sub-2-3', title: 'Build hero section', isCompleted: false },
      { id: 'sub-2-4', title: 'Add feature sections', isCompleted: false },
    ],
  },
  {
    id: 'task-3',
    projectId: 'proj-1',
    title: 'Setup user authentication',
    description: 'Implement login and signup functionality.',
    status: 'To-Do',
    priority: 'Medium',
    deadline: '2024-06-30T00:00:00.000Z',
    subTasks: [],
  },
  // Project 2 Tasks
  {
    id: 'task-4',
    projectId: 'proj-2',
    title: 'Market research for mobile app features',
    description: 'Analyze competitors and identify key features for the new mobile app.',
    status: 'Done',
    priority: 'High',
    deadline: '2024-07-01T00:00:00.000Z',
    subTasks: [],
  },
  {
    id: 'task-5',
    projectId: 'proj-2',
    title: 'Create App Store and Play Store listings',
    description: 'Write descriptions, take screenshots, and prepare all assets for store submission.',
    status: 'To-Do',
    priority: 'Medium',
    deadline: '2024-09-30T00:00:00.000Z',
    subTasks: [
      { id: 'sub-5-1', title: 'Write app description', isCompleted: false },
      { id: 'sub-5-2', title: 'Design promotional graphics', isCompleted: false },
    ],
  },
    {
    id: 'task-6',
    projectId: 'proj-2',
    title: 'Overdue Task Example',
    description: 'This is a task that is past its deadline.',
    status: 'In-Progress',
    priority: 'Low',
    deadline: '2024-01-01T00:00:00.000Z',
    subTasks: [],
  },
];

export const getProjects = async () => {
  return Promise.resolve(MOCK_PROJECTS);
};

export const getProjectById = async (id: string) => {
  return Promise.resolve(MOCK_PROJECTS.find(p => p.id === id));
};

export const getTasks = async () => {
  return Promise.resolve(MOCK_TASKS);
};

export const getTasksByProjectId = async (projectId: string) => {
  return Promise.resolve(MOCK_TASKS.filter(t => t.projectId === projectId));
};
