import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/user-nav';

export function AppHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
    >
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="ml-6 flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/jobs"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Jobs
          </Link>
          <Link
            href="/dashboard"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button asChild>
            <Link href="/dashboard/jobs/new">Post a Job</Link>
          </Button>
          <UserNav />
        </div>
      </div>
    </header>
  );
}
