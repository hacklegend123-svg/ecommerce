import Image from 'next/image';
import { applications } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'outline' | 'destructive' } = {
    Pending: 'default',
    Reviewed: 'secondary',
    Interviewing: 'outline',
    Offered: 'default',
    Rejected: 'destructive',
}

export default function ApplicationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Candidate Applications"
        description="Review and manage applications for your job listings."
      />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-accent">Recent Applicants</CardTitle>
          <CardDescription>
            Here are the latest candidates who have applied to your jobs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Applying For</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Applied On</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={app.applicant.avatarUrl} alt={app.applicant.name} data-ai-hint="person portrait" />
                        <AvatarFallback>{app.applicant.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{app.applicant.name}</p>
                        <p className="text-sm text-muted-foreground">{app.applicant.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{app.job.title}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[app.status] || 'default'}>{app.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Profile & Cover Letter</DropdownMenuItem>
                        <DropdownMenuItem>Schedule Interview</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Reject</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
