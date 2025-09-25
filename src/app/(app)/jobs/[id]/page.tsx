import { jobs } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, MapPin, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id);

  if (!job) {
    notFound();
  }

  const requirements = Array.isArray(job.requirements) ? job.requirements : [job.requirements];

  return (
    <div className="container max-w-4xl py-8">
      <div className="flex items-center gap-4 mb-6">
        <Image
          src={job.company.logoUrl}
          alt={`${job.company.name} logo`}
          width={80}
          height={80}
          className="rounded-lg border p-1"
          data-ai-hint="logo"
        />
        <div>
          <PageHeader title={job.title} />
          <p className="text-lg text-muted-foreground">{job.company.name}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h2 className="font-headline text-2xl font-semibold mb-4 text-accent">Job Description</h2>
            <p className="text-foreground/90 leading-relaxed">{job.description}</p>
          </div>
          <div>
            <h2 className="font-headline text-2xl font-semibold mb-4 text-accent">Requirements</h2>
            <ul className="space-y-2">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 shrink-0" />
                  <span className="text-foreground/90">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-accent">Job Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center">
                <Briefcase className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{job.compensation}</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <span className="text-xs">
                  Posted on {new Date(job.postedAt).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>
          <Button size="lg" className="w-full font-headline">Apply Now</Button>
        </div>
      </div>
    </div>
  );
}
