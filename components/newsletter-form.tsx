import { ArrowUpRight } from "lucide-react";

export const emailOctopusSignupUrl = "https://aurora-1.eo.page/mhq1c";

export function NewsletterForm({ source = "aurora-site" }: { source?: string }) {
  return <div className="newsletter-form" data-signup-source={source}>
    <p><strong>Ready for your next jewelry decision?</strong><span>EmailOctopus securely manages The Aurora Edit subscription.</span></p>
    <a className="newsletter-link" href={emailOctopusSignupUrl} target="_blank" rel="noopener noreferrer">Join The Aurora Edit <ArrowUpRight size={16}/></a>
  </div>;
}
