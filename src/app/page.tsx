import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, ScreenShare, MessageSquare, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');
  const featureImage1 = PlaceHolderImages.find(p => p.id === 'feature-1');
  const featureImage2 = PlaceHolderImages.find(p => p.id === 'feature-2');

  const features = [
    {
      icon: <ScreenShare className="h-10 w-10 text-primary" />,
      title: "Seamless Screen Sharing",
      description: "Share your entire screen or a specific window with a single click. Perfect for presentations and collaborative work.",
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-primary" />,
      title: "Real-time Text Chat",
      description: "Engage with participants using the integrated group chat. Send messages, emojis, and files instantly.",
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Participant Management",
      description: "As a host, you have full control. Mute participants, manage permissions, and ensure your meeting runs smoothly.",
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter font-headline">
                Seamless Video Conferencing for Everyone.
              </h1>
              <p className="text-lg text-muted-foreground">
                ConnectNow offers a reliable, secure, and user-friendly platform for all your virtual meeting needs. Whether for work, school, or personal use, we've got you covered.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg">
                  <Link href="/register">Get Started for Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/login">Join a Meeting</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={400}
                  className="rounded-xl shadow-2xl"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose ConnectNow?</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We provide a robust set of features designed for modern communication and collaboration.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="pt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             {featureImage1 && (
                <Image
                  src={featureImage1.imageUrl}
                  alt={featureImage1.description}
                  width={600}
                  height={400}
                  className="rounded-xl shadow-2xl"
                  data-ai-hint={featureImage1.imageHint}
                />
              )}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Crystal-Clear Video and Audio</h2>
              <p className="text-lg text-muted-foreground">
                Experience high-definition video and crisp audio powered by WebRTC. Our platform adapts to your network quality to ensure a stable connection.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-accent" /> HD Video and Audio</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-accent" /> Mute/Unmute Controls</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-accent" /> Turn Video On/Off</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Create an account today and experience the future of video conferencing.
            </p>
            <Button asChild size="lg" className="shadow-lg">
              <Link href="/register">Sign Up Now</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
