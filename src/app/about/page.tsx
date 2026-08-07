import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Globe, Target, Lightbulb, Moon, Brain, Salad, Dumbbell, Droplets, Utensils, CheckCircle2 } from 'lucide-react';

const teamMembers = [
  {
    name: "Prananya Chilamkurty",
    role: "Founder & President",
    image: "https://storage.googleapis.com/stabl-media/team-images/sarah.png",
    fallback: "PC",
    bio: "Prananya started SHIFT after noticing how many of her peers relied on sugary drinks to get through the day. She's passionate about holistic wellness and community building.",
  },
  {
    name: "Jeevel Kaur",
    role: "Head of Events",
    image: "https://storage.googleapis.com/stabl-media/team-images/david.png",
    fallback: "JK",
    bio: "Jeevel organizes all of our workshops and community fairs. She believes that learning about health should be fun, interactive, and accessible to everyone.",
  },
  {
    name: "Emily Rodriguez",
    role: "Content & Social Media Lead",
    image: "https://storage.googleapis.com/stabl-media/team-images/emily.png",
    fallback: "ER",
    bio: "Emily crafts our story online, sharing recipes, tips, and student stories. She's a creative force who loves connecting with the community on social media.",
  },
  {
    name: "Michael Johnson",
    role: "Campus Outreach Coordinator",
    image: "https://storage.googleapis.com/stabl-media/team-images/michael.png",
    fallback: "MJ",
    bio: "Michael works to bring SHIFT to more schools. He's dedicated to building a nationwide network of students who are passionate about making healthier choices.",
  },
];

const focusAreas = [
  { icon: <Salad className="h-7 w-7 text-primary" />, label: "Nutrition", description: "Understanding food choices that fuel performance and wellbeing." },
  { icon: <Dumbbell className="h-7 w-7 text-primary" />, label: "Physical Wellness", description: "Encouraging movement and active habits that fit student life." },
  { icon: <Brain className="h-7 w-7 text-primary" />, label: "Mental Wellness", description: "Reducing stigma and sharing tools for emotional health." },
  { icon: <Utensils className="h-7 w-7 text-primary" />, label: "Healthy Food Choices", description: "Making nutritious eating practical, affordable, and enjoyable." },
  { icon: <Droplets className="h-7 w-7 text-primary" />, label: "Healthy Beverages", description: "Our signature juice-for-soda swaps and hydration education." },
  { icon: <Moon className="h-7 w-7 text-primary" />, label: "Sleep", description: "Building awareness around sleep hygiene and rest as a wellness pillar." },
];

const initiatives = [
  "Juice-for-Soda Exchanges",
  "Monthly Educational Meetings",
  "Community Health Fairs",
  "Wellness Workshops (Sleep, Nutrition, Mental Health)",
  "Social Media Education (@shift.studentinitiative)",
];

export default function AboutPage() {
  return (
    <>
      {/* S2: ABOUT DESCRIPTION */}
      <section className="bg-primary/5">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              The Story of SHIFT
            </h1>
            <p className="text-lg text-foreground/80 md:text-xl">
              SHIFT is a student-led initiative focused on creating healthier and more mindful choices in our everyday lives—across sleep, nutrition, mental wellness, physical wellness, and healthy beverages.
            </p>
            <p className="text-foreground/70">
              We're not about restriction; we're about positive substitution. Small, sustainable changes that add up to lasting impact.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://healthy.ucdavis.edu/sites/g/files/dgvnsk7626/files/styles/sf_landscape_16x9/public/media/images/spa%20water2.png?h=ab949e0b&itok=AsMOYGsa"
              data-ai-hint="students team diverse"
              alt="A diverse group of students collaborating on the SHIFT initiative."
              width={700}
              height={500}
              className="aspect-video w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* S3: WHAT WE FOCUS ON */}
      <section id="wellness-areas">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">What We Focus On</h2>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
              SHIFT covers every dimension of student wellness—not just what you drink.
            </p>
          </div>
          <div className="mx-auto mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <Card key={area.label} className="flex flex-row items-start gap-4 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  {area.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{area.label}</h3>
                  <p className="mt-1 text-sm text-foreground/70">{area.description}</p>
                </div>
              </Card>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-foreground/70 border border-primary/20 rounded-lg bg-primary/5 px-6 py-4">
            While our signature juice-for-soda swaps are one way we promote healthy beverages, SHIFT encompasses all aspects of student wellness.
          </p>
        </div>
      </section>

      {/* S4: MISSION / VISION */}
      <section className="bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            <Card className="flex flex-col items-center text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-2xl font-bold font-headline">Our Mission</h3>
                <p className="mt-2 text-foreground/70">To empower individuals and communities to take control of their health and habits through practical, engaging, and sustainable alternatives.</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-2xl font-bold font-headline">Our Vision</h3>
                <p className="mt-2 text-foreground/70">A world where conscious decision-making is the norm, and healthy choices feel doable and motivating for everyone.</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-2xl font-bold font-headline">Our Approach</h3>
                <p className="mt-2 text-foreground/70">We focus on education, not elimination. By showcasing tasty and beneficial alternatives, we make the shift to a healthier lifestyle feel exciting and achievable.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* S7: BEYOND JUICE SWAPS / INITIATIVES */}
      <section>
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Beyond Juice Swaps</h2>
              <p className="text-foreground/80 md:text-lg">
                While our juice-for-soda exchanges are our signature program, SHIFT leads multiple wellness initiatives:
              </p>
            </div>
            <ul className="mt-8 space-y-4">
              {initiatives.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MEET THE TEAM */}
      <section className="bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Meet the Team</h2>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
              We're a group of passionate students dedicated to making a difference.
            </p>
          </div>
          <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <Card key={member.name} className="h-full text-center">
                <CardContent className="flex h-full flex-col items-center justify-start p-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback>{member.fallback}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-xl font-bold">{member.name}</h3>
                  <p className="font-semibold text-primary">{member.role}</p>
                  <p className="mt-2 text-sm text-foreground/70">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
