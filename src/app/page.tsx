import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, MapPin, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { jobs } from '@/lib/data';
import { AppHeader } from '@/components/app-header';

export default function Home() {
  const featuredJobs = jobs.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-accent">
                    Find Your Next Opportunity with BizConnect
                  </h1>
                  <p className="max-w-[600px] text-foreground/80 md:text-xl">
                    Our job marketplace connects talented individuals with exciting opportunities at local small businesses.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/jobs" className="font-headline">
                      Browse Jobs
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/dashboard/jobs/new" className="font-headline">
                      Post a Job
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/seed/biz-hero/600/400"
                width={600}
                height={400}
                alt="Hero"
                data-ai-hint="team collaboration"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full"
              />
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-10 text-accent">
              Featured Jobs
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredJobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="font-headline text-xl mb-1 text-accent">{job.title}</CardTitle>
                        <p className="text-sm text-foreground/80">{job.company.name}</p>
                      </div>
                      <Badge variant="secondary">{job.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center text-sm text-foreground/80">
                      <MapPin className="mr-2 h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm text-foreground/80">
                      <Briefcase className="mr-2 h-4 w-4" />
                      {job.compensation}
                    </div>
                    <p className="text-sm text-foreground/90 line-clamp-2">
                      {job.description}
                    </p>
                    <Button asChild variant="link" className="p-0 h-auto">
                      <Link href={`/jobs/${job.id}`}>
                        View Details <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/jobs" className="font-headline">View All Jobs</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center py-6 px-4 md:px-6 border-t bg-card">
        <p className="text-sm text-foreground/80">&copy; {new Date().getFullYear()} BizConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}
