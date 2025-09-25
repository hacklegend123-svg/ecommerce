import { PageHeader } from "@/components/page-header";
import { AIMatcher } from "./ai-matcher";

export default function MatcherPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="AI-Powered Job Matching"
        description="Let our AI assistant analyze your job postings and find the best candidates from the talent pool."
      />
      <AIMatcher />
    </div>
  );
}
