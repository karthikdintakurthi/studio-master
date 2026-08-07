import ContactForm from "@/components/contact-form";
import { CheckCircle2, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const benefits = [
  { text: "Learn about sleep hygiene and wellness from experts", isNew: true },
  { text: "Discover nutrition tips from guest nutritionists", isNew: true },
  { text: "Earn SSL hours for community service", isNew: false },
  { text: "Get college recommendation letters", isNew: false },
  { text: "Build leadership experience across all wellness areas", isNew: false },
  { text: "Access fresh juice samples and healthy swap events", isNew: false },
  { text: "Participate in mental health discussions and workshops", isNew: true },
  { text: "Connect with a community of health-minded students", isNew: false },
];

const leadershipRoles = [
  { title: "Juice Program Manager", description: "Leads our signature juice-for-soda exchange events.", isNew: false },
  { title: "Social Media Director", description: "Manages @shift.studentinitiative and content strategy.", isNew: false },
  { title: "Events Coordinator", description: "Plans meetings, fairs, and community outreach.", isNew: false },
  { title: "Nutrition Education Lead", description: "Develops educational content and expert speaker series.", isNew: true },
  { title: "Sleep Wellness Ambassador", description: "Raises awareness around sleep hygiene and rest.", isNew: true },
  { title: "Mental Health Coordinator", description: "Facilitates mental health discussions and resources.", isNew: true },
];

export default function JoinPage() {
  return (
    <>
      <section className="bg-primary/5">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Join SHIFT at Clarksburg High School</h1>
          <p className="mx-auto mt-4 max-w-[700px] text-lg text-foreground/80 md:text-xl">
            Ready to make a difference? Fill out the form below to become a member of your school's SHIFT chapter.
          </p>
        </div>
      </section>

      {/* S13: WHY JOIN SHIFT */}
      <section>
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Why Join SHIFT?</h2>
            <p className="mt-3 text-foreground/70 md:text-lg">
              SHIFT is more than a club—it's a community dedicated to every dimension of student wellness.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit.text} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-foreground/80 text-sm">
                    {benefit.text}
                    {benefit.isNew && (
                      <Badge variant="secondary" className="ml-2 text-xs">New</Badge>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* S8: LEADERSHIP ROLES */}
      <section className="bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Leadership Opportunities</h2>
            <p className="mt-3 text-foreground/70 md:text-lg">
              We're building a leadership team across <strong>all</strong> wellness areas:
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {leadershipRoles.map((role) => (
                <Card key={role.title} className={role.isNew ? "border-primary/40 bg-primary/5" : ""}>
                  <CardContent className="flex items-start gap-3 p-4">
                    <Star className={`mt-0.5 h-5 w-5 shrink-0 ${role.isNew ? "text-primary" : "text-foreground/40"}`} />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm">{role.title}</p>
                        {role.isNew && <Badge variant="outline" className="text-xs border-primary/40 text-primary">New Role</Badge>}
                      </div>
                      <p className="mt-0.5 text-xs text-foreground/60">{role.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="application-form">
        <div className="container mx-auto px-4 md:px-6">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
