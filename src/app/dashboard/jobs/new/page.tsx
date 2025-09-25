import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function NewJobPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <PageHeader
        title="Create a New Job Posting"
        description="Fill out the details below to find your next great hire."
      />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-accent">Job Details</CardTitle>
          <CardDescription>
            Provide as much detail as possible to attract the right candidates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="job-title">Job Title</Label>
            <Input id="job-title" placeholder="e.g., Senior Software Engineer" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="job-type">Job Type</Label>
              <Select>
                <SelectTrigger id="job-type">
                  <SelectValue placeholder="Select job type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="e.g., San Francisco, CA or Remote" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="compensation">Compensation</Label>
            <Input id="compensation" placeholder="e.g., $100,000 - $120,000 per year" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Job Description</Label>
            <Textarea id="description" rows={6} placeholder="Describe the role, responsibilities, and company culture." />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="requirements">Requirements</Label>
            <Textarea id="requirements" rows={4} placeholder="List the required skills, experience, and qualifications. One per line." />
          </div>

          <div className="flex justify-end gap-2">
             <Button variant="outline">Save Draft</Button>
            <Button>Publish Job</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
