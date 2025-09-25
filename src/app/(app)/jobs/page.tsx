import { jobs } from '@/lib/data';
import { JobCard } from '@/components/job-card';
import { PageHeader } from '@/components/page-header';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function JobsPage() {
  return (
    <div className="container py-8">
      <PageHeader
        title="Find Your Next Job"
        description="Browse through our open positions and find the perfect fit for you."
      />
      <div className="mt-8 mb-10 flex flex-col gap-4 sm:flex-row">
        <Input placeholder="Search by keyword..." className="max-w-xs" />
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="full-time">Full-time</SelectItem>
            <SelectItem value="part-time">Part-time</SelectItem>
            <SelectItem value="contract">Contract</SelectItem>
            <SelectItem value="internship">Internship</SelectItem>
          </SelectContent>
        </Select>
        <Input placeholder="Location" className="w-[180px]" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
