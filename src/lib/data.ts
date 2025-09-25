import type { Company, Job, Applicant, Application } from './types';
import { placeholderImages } from './placeholder-images.json';

const getPlaceholder = (id: string) =>
  placeholderImages.find((p) => p.id === id)?.imageUrl || 'https://picsum.photos/seed/default/100/100';

export const companies: Company[] = [
  { id: 'comp-1', name: 'Innovate Co.', logoUrl: getPlaceholder('logo1') },
  { id: 'comp-2', name: 'Sunrise Bakery', logoUrl: getPlaceholder('logo2') },
  { id: 'comp-3', name: 'Quantum Solutions', logoUrl: getPlaceholder('logo3') },
  { id: 'comp-4', name: 'Evergreen Gardens', logoUrl: getPlaceholder('logo4') },
];

export const jobs: Job[] = [
  {
    id: 'job-1',
    title: 'Frontend Developer',
    company: companies[0],
    location: 'Remote',
    type: 'Full-time',
    compensation: '$80,000 - $110,000',
    description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building the client-side of our web applications. You should be able to translate our company and customer needs into functional and appealing interactive applications.',
    requirements: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    postedAt: new Date('2023-10-01'),
  },
  {
    id: 'job-2',
    title: 'Artisan Baker',
    company: companies[1],
    location: 'San Francisco, CA',
    type: 'Part-time',
    compensation: '$22 - $28/hour',
    description: 'Sunrise Bakery is seeking a passionate Artisan Baker to create high-quality breads and pastries. Early morning availability is a must. Experience with sourdough is a plus.',
    requirements: ['2+ years baking experience', 'Food Handler Certification', 'Passion for quality ingredients'],
    postedAt: new Date('2023-10-05'),
  },
  {
    id: 'job-3',
    title: 'AI/ML Engineer',
    company: companies[2],
    location: 'New York, NY',
    type: 'Full-time',
    compensation: '$120,000 - $160,000',
    description: 'Join Quantum Solutions to work on cutting-edge AI projects. We are seeking an engineer with a strong background in machine learning models and data pipelines to help build the next generation of intelligent systems.',
    requirements: ['Python', 'TensorFlow or PyTorch', 'Cloud (AWS/GCP)', 'NLP'],
    postedAt: new Date('2023-10-10'),
  },
  {
    id: 'job-4',
    title: 'Landscape Designer',
    company: companies[3],
    location: 'Austin, TX',
    type: 'Contract',
    compensation: '$5,000 - $10,000 per project',
    description: 'Evergreen Gardens is looking for a creative Landscape Designer for residential projects. You will work directly with clients to design beautiful and sustainable outdoor spaces.',
    requirements: ['Portfolio of previous work', 'Knowledge of local flora', 'AutoCAD or similar software'],
    postedAt: new Date('2023-10-12'),
  },
   {
    id: 'job-5',
    title: 'Marketing Intern',
    company: companies[0],
    location: 'Remote',
    type: 'Internship',
    compensation: '$20/hour',
    description: 'Innovate Co. is looking for a Marketing Intern to assist with social media campaigns, content creation, and market research. This is a great opportunity to learn and grow in a fast-paced environment.',
    requirements: ['Currently enrolled in a college degree program', 'Strong writing skills', 'Familiarity with social media platforms'],
    postedAt: new Date('2023-10-15'),
  },
];

export const applicants: Applicant[] = [
  {
    id: 'app-1',
    name: 'Alice Johnson',
    avatarUrl: getPlaceholder('avatar1'),
    email: 'alice.j@example.com',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    experience: '3 years as a Software Engineer at TechCorp. Led the development of a major e-commerce platform.',
  },
  {
    id: 'app-2',
    name: 'Bob Williams',
    avatarUrl: getPlaceholder('avatar2'),
    email: 'bob.w@example.com',
    skills: ['Baking', 'Pastry', 'Kitchen Management', 'Inventory Control'],
    experience: '5 years as a Head Baker at The Daily Bread. Managed a team of 5 and developed new recipes.',
  },
  {
    id: 'app-3',
    name: 'Charlie Brown',
    avatarUrl: getPlaceholder('avatar3'),
    email: 'charlie.b@example.com',
    skills: ['Python', 'PyTorch', 'Data Analysis', 'Computer Vision'],
    experience: 'M.S. in Computer Science with a focus on AI. Published 2 papers on neural network optimization.',
  },
];

export const applications: Application[] = [
    {
        id: 'appl-1',
        job: jobs[0],
        applicant: applicants[0],
        coverLetter: "I am very excited about the Frontend Developer position at Innovate Co. My experience with React and TypeScript aligns perfectly with your requirements.",
        appliedAt: new Date('2023-10-02'),
        status: 'Reviewed',
    },
    {
        id: 'appl-2',
        job: jobs[2],
        applicant: applicants[2],
        coverLetter: "As a recent M.S. graduate with a specialization in AI, I am eager to apply my academic knowledge to real-world problems at Quantum Solutions.",
        appliedAt: new Date('2023-10-11'),
        status: 'Pending',
    },
    {
        id: 'appl-3',
        job: jobs[0],
        applicant: {
            id: 'app-4',
            name: 'Diana Prince',
            avatarUrl: getPlaceholder('avatar4'),
            email: 'diana.p@example.com',
            skills: ['Vue.js', 'JavaScript', 'CSS', 'Firebase'],
            experience: '2 years as a Jr. Web Developer. Worked on several client websites and internal tools.',
        },
        coverLetter: "I believe my skills in modern frontend frameworks would make me a great addition to your team.",
        appliedAt: new Date('2023-10-04'),
        status: 'Interviewing',
    }
]
