import Link from 'next/link';
import Image from 'next/image';
import type { Job } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase, ArrowRight } from 'lucide-react';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
             <Image
                src={job.company.logoUrl}
                alt={`${job.company.name} logo`}
                width={40}
                height={40}
                className="rounded-full border"
                data-ai-hint="logo"
              />
            <div>
              <CardTitle className="font-headline text-lg mb-1 text-accent">
                <Link href={`/jobs/${job.id}`} className="hover:underline">
                  {job.title}
                </Link>
              </CardTitle>
              <p className="text-sm text-muted-foreground">{job.company.name}</p>
            </div>
          </div>
          <Badge variant="outline" className="shrink-0">{job.type}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col space-y-4">
        <p className="text-sm text-foreground/80 line-clamp-3 flex-grow">
          {job.description}
        </p>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center">
            <MapPin className="mr-2 h-4 w-4" />
            {job.location}
          </div>
          <div className="flex items-center">
            <Briefcase className="mr-2 h-4 w-4" />
            {job.compensation}
          </div>
        </div>
        <div className="pt-2">
            <Button asChild variant="secondary" className="w-full">
                <Link href={`/jobs/${job.id}`}>
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
