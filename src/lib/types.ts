export interface Company {
  id: string;
  name: string;
  logoUrl: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  compensation: string;
  description: string;
  requirements: string[] | string;
  postedAt: Date;
}

export interface Applicant {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  skills: string[];
  experience: string;
}

export interface Application {
  id: string;
  job: Job;
  applicant: Applicant;
  coverLetter: string;
  appliedAt: Date;
  status: 'Pending' | 'Reviewed' | 'Interviewing' | 'Offered' | 'Rejected';
}
