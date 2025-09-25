import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { applicants } from '@/lib/data';

export default function ProfilePage() {
  const user = applicants[0]; // mock user

  return (
    <div className="container max-w-4xl py-8">
      <PageHeader title="Your Profile" description="Keep your profile updated to attract the best opportunities." />
      
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-accent">Edit Profile</CardTitle>
          <CardDescription>Make changes to your profile here. Click save when you're done.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person portrait" />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className='space-y-2'>
              <Label htmlFor="picture">Profile Picture</Label>
              <Input id="picture" type="file" />
              <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>

          <Separator />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={user.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={user.email} />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="skills">Skills</Label>
            <Input id="skills" defaultValue={user.skills.join(', ')} />
            <p className="text-xs text-muted-foreground">
              Comma-separated list of your top skills.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience">Experience</Label>
            <Textarea id="experience" rows={5} defaultValue={user.experience} />
            <p className="text-xs text-muted-foreground">
              Summarize your professional experience.
            </p>
          </div>

          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
