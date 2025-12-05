import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface JobApplication {
  id: string;
  companyName: string;
  jobTitle: string;
  jobType: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  status: 'Applied' | 'Interview Scheduled' | 'Rejected' | 'Selected';
  location: string;
  appliedDate: string;
  notes: string;
}

interface ApplicationsContextType {
  applications: JobApplication[];
  addApplication: (app: Omit<JobApplication, 'id'>) => void;
  updateApplication: (id: string, app: Partial<JobApplication>) => void;
  deleteApplication: (id: string) => void;
}

const ApplicationsContext = createContext<ApplicationsContextType | undefined>(undefined);

const initialApplications: JobApplication[] = [
  {
    id: '1',
    companyName: 'Google',
    jobTitle: 'Frontend Developer',
    jobType: 'Full-time',
    status: 'Interview Scheduled',
    location: 'Mountain View, CA',
    appliedDate: '2024-01-15',
    notes: 'Applied through referral',
  },
  {
    id: '2',
    companyName: 'Meta',
    jobTitle: 'React Developer',
    jobType: 'Full-time',
    status: 'Applied',
    location: 'Menlo Park, CA',
    appliedDate: '2024-01-20',
    notes: 'Direct application',
  },
  {
    id: '3',
    companyName: 'Amazon',
    jobTitle: 'Software Engineer Intern',
    jobType: 'Internship',
    status: 'Rejected',
    location: 'Seattle, WA',
    appliedDate: '2024-01-10',
    notes: 'Summer internship program',
  },
  {
    id: '4',
    companyName: 'Microsoft',
    jobTitle: 'Full Stack Developer',
    jobType: 'Full-time',
    status: 'Selected',
    location: 'Redmond, WA',
    appliedDate: '2024-01-05',
    notes: 'Accepted offer!',
  },
  {
    id: '5',
    companyName: 'Netflix',
    jobTitle: 'UI Engineer',
    jobType: 'Contract',
    status: 'Applied',
    location: 'Los Gatos, CA',
    appliedDate: '2024-01-25',
    notes: '6-month contract',
  },
  {
    id: '6',
    companyName: 'Apple',
    jobTitle: 'iOS Developer',
    jobType: 'Full-time',
    status: 'Interview Scheduled',
    location: 'Cupertino, CA',
    appliedDate: '2024-01-18',
    notes: 'Technical round scheduled',
  },
  {
    id: '7',
    companyName: 'Spotify',
    jobTitle: 'Web Developer',
    jobType: 'Part-time',
    status: 'Applied',
    location: 'Stockholm, Sweden',
    appliedDate: '2024-01-22',
    notes: 'Remote position',
  },
  {
    id: '8',
    companyName: 'Twitter',
    jobTitle: 'Frontend Engineer',
    jobType: 'Full-time',
    status: 'Rejected',
    location: 'San Francisco, CA',
    appliedDate: '2024-01-08',
    notes: 'Position filled internally',
  },
];

export const ApplicationsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem('jobtrackr_applications');
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const saveToStorage = (apps: JobApplication[]) => {
    localStorage.setItem('jobtrackr_applications', JSON.stringify(apps));
    setApplications(apps);
  };

  const addApplication = (app: Omit<JobApplication, 'id'>) => {
    const newApp: JobApplication = {
      ...app,
      id: Date.now().toString(),
    };
    saveToStorage([...applications, newApp]);
  };

  const updateApplication = (id: string, updates: Partial<JobApplication>) => {
    saveToStorage(applications.map(app => 
      app.id === id ? { ...app, ...updates } : app
    ));
  };

  const deleteApplication = (id: string) => {
    saveToStorage(applications.filter(app => app.id !== id));
  };

  return (
    <ApplicationsContext.Provider value={{ applications, addApplication, updateApplication, deleteApplication }}>
      {children}
    </ApplicationsContext.Provider>
  );
};

export const useApplications = () => {
  const context = useContext(ApplicationsContext);
  if (!context) {
    throw new Error('useApplications must be used within an ApplicationsProvider');
  }
  return context;
};
