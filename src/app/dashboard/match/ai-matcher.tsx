"use client";

import { useState } from "react";
import { matchJobsToApplicants, type MatchJobsToApplicantsOutput } from "@/ai/flows/ai-match-jobs-to-applicants";
import { jobs, applicants } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Bot, Loader2, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

type MatchResult = MatchJobsToApplicantsOutput;

export function AIMatcher() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<MatchResult | null>(null);
  const { toast } = useToast();

  const handleMatch = async () => {
    setLoading(true);
    setResults(null);
    try {
      const jobPostings = jobs.map(j => ({
        title: j.title,
        description: j.description,
        requirements: Array.isArray(j.requirements) ? j.requirements.join(', ') : j.requirements,
      }));
      const applicantProfiles = applicants.map(a => ({
        name: a.name,
        skills: a.skills,
        experience: a.experience,
      }));
      
      const res = await matchJobsToApplicants({ jobPostings, applicantProfiles });
      setResults(res);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to run the AI matching process. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Card className="mb-8 bg-card/50">
        <CardHeader>
          <CardTitle className="font-headline text-accent flex items-center gap-2"><Bot /> Find Best Matches</CardTitle>
          <CardDescription>Click the button below to start the matching process. The AI will compare all your open jobs with all available applicants.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={handleMatch} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Start AI Matching"
            )}
          </Button>
        </CardFooter>
      </Card>

      {results && (
        <div>
          <h2 className="font-headline text-2xl font-bold mb-4 text-accent">Matching Results</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((match, index) => {
              const applicant = applicants.find(a => a.name === match.applicantName);
              const scorePercentage = Math.round(match.matchScore * 100);
              return (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                       <CardTitle className="font-headline text-lg text-accent">{match.jobTitle}</CardTitle>
                       <div className="flex items-center gap-1 text-sm font-bold text-primary">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{scorePercentage}%</span>
                       </div>
                    </div>
                     <CardDescription>Match for <span className="font-semibold text-foreground">{match.applicantName}</span></CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-4">
                     <div className="flex items-center gap-3">
                        {applicant && (
                             <Avatar>
                                <AvatarImage src={applicant.avatarUrl} alt={applicant.name} data-ai-hint="person portrait" />
                                <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        )}
                        <div className="w-full">
                            <p className="text-sm font-medium">Match Score</p>
                            <Progress value={scorePercentage} className="w-full h-2 mt-1" />
                        </div>
                     </div>
                    <div>
                        <p className="text-sm font-semibold mb-1">Justification:</p>
                        <p className="text-sm text-muted-foreground">{match.justification}</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="secondary" className="w-full">View Profile</Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
