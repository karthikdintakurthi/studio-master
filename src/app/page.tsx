import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Map, Sparkles, Users, Moon, Brain, Salad, Dumbbell, Droplets } from 'lucide-react';
import AIDrinkSuggester from '@/components/ai-drink-suggester';

const values = [
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: "Informed Choices",
    description: "Empowering students with knowledge about healthier options across all areas of wellness.",
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Community",
    description: "Building a supportive network of students passionate about wellness.",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Positive Change",
    description: "Celebrating every small step towards a healthier lifestyle.",
  },
  {
    icon: <Map className="h-8 w-8 text-primary" />,
    title: "Authenticity",
    description: "Sharing real stories and experiences to inspire and connect.",
  },
]

const wellnessAreas = [
  { icon: <Moon className="h-6 w-6 text-primary" />, label: "Sleep" },
  { icon: <Salad className="h-6 w-6 text-primary" />, label: "Nutrition" },
  { icon: <Brain className="h-6 w-6 text-primary" />, label: "Mental Health" },
  { icon: <Dumbbell className="h-6 w-6 text-primary" />, label: "Physical Wellness" },
  { icon: <Droplets className="h-6 w-6 text-primary" />, label: "Healthy Beverages" },
]

const testimonials = [
  {
    name: "Jessica L.",
    major: "Biology Student",
    image: "https://storage.googleapis.com/stabl-media/team-images/jessica.png",
    fallback: "JL",
    testimonial: "I used to run on sugary energy drinks. The SHIFT recipe book showed me how to make amazing iced teas that give me a clean energy boost. It's been a game-changer for my study sessions!",
    swap: "Energy Drinks → Green Tea",
  },
  {
    name: "Mike P.",
    major: "Engineering Student",
    image: "https://storage.googleapis.com/stabl-media/team-images/mike.png",
    fallback: "MP",
    testimonial: "The AI tool is so cool! I told it I liked sour, fruity drinks, and it suggested a sparkling water with lime and mint. I feel so much more hydrated and focused in class.",
    swap: "Soda → Sparkling Water",
  },
  {
    name: "Chloe T.",
    major: "Art History Student",
    image: "https://storage.googleapis.com/stabl-media/team-images/chloe.png",
    fallback: "CT",
    testimonial: "I love the community events. I met other students who are also into health and wellness, and even discovered a local kombucha vendor I'd never heard of. It's so much more than just not drinking soda.",
    swap: "Sugary Lattes → Kombucha",
  },
];


export default function Home() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="bg-primary/5 py-24 sm:py-32 md:py-40">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Make the SHIFT.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80 md:text-xl">
            Join the student wellness movement. Discover healthier, delicious drink alternatives that fuel your body and mind. From sleep and nutrition to mental wellness and more, we empower every student.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="#swap-tool">Find Your Healthy Swap <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/join#application-form">Join SHIFT Club</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* S15: QUICK STATS / WELLNESS AREAS HIGHLIGHT */}
      <section className="border-b bg-primary py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
            <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">
              We focus on 5 wellness areas
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {wellnessAreas.map((area) => (
                <div key={area.label} className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5">
                  <span className="[&_svg]:text-primary-foreground">{area.icon}</span>
                  <span className="text-sm font-medium text-primary-foreground">{area.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section>
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Our Values</h2>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
              SHIFT is built on a foundation of support, knowledge, and positive change.
            </p>
          </div>
          <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {value.icon}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* S5: OUR SIGNATURE PROGRAM */}
      <section className="bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge className="text-sm">Signature Program</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Our Signature Program: Juice-for-Soda Exchanges
            </h2>
            <p className="text-lg text-foreground/80">
              At our monthly meetings and events, students swap sugary sodas for fresh-pressed juices—tasting the difference firsthand. We partner with local vendors, offer free samples, and make healthy swaps fun and delicious.
            </p>
            <p className="text-foreground/70 border-l-4 border-primary/30 pl-4 text-left">
              This is one of our key initiatives. SHIFT also runs monthly wellness meetings, educational workshops, community health fairs, and resources on sleep, nutrition, and mental wellness.
            </p>
            <div className="pt-2">
              <Button asChild variant="outline">
                <Link href="/events">See Upcoming Events <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI SWAP TOOL */}
      <section id="swap-tool">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl">
             <AIDrinkSuggester />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Real Stories, Real Impact</h2>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
              See how students like you have made the switch to a healthier lifestyle.
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="mx-auto mt-12 w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex flex-col items-start gap-4 p-6">
                        <Badge variant="outline" className="border-accent text-accent-foreground">{testimonial.swap}</Badge>
                        <p className="flex-1 text-foreground/80">"{testimonial.testimonial}"</p>
                        <div className="flex w-full items-center gap-4 pt-4">
                          <Avatar>
                            <AvatarImage src={testimonial.image} alt={testimonial.name} />
                            <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-foreground/70">{testimonial.major}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
