export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'Admin' | 'User';
};

export type SubTask = {
  id: string;
  title: string;
  isCompleted: boolean;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: 'To-Do' | 'In-Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  deadline: string; // ISO date string
  subTasks: SubTask[];
  projectId: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  status: 'Active' | 'Completed';
};
