import Image from 'next/image';
import { Card } from '../ui/card';

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">About Me</h2>
          <p className="mt-4 text-lg text-muted-foreground">A little bit about my journey and passion.</p>
        </div>
        <Card className="overflow-hidden border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-80 md:h-auto">
              <Image
                src="https://images.unsplash.com/photo-1651281842095-487b3f1fdcc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtZW4lMjB3aXRoJTIwYmxhY2slMjBzdWl0JTIwJTIwYmx1ciUyMGZhY2V8ZW58MHx8fHwxNzU2MTE4NTY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Saugat Rasaili"
                layout="fill"
                objectFit="cover"
                data-ai-hint="portrait man"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-semibold text-primary">I'm Saugat Rasaili, a developer who loves building beautiful and interactive web experiences.</h3>
              <p className="mt-4 text-muted-foreground">
                From a young age, I was fascinated by how technology could bring ideas to life. This curiosity led me to the world of web development, where I found my passion for combining clean code with aesthetic design.
              </p>
              <p className="mt-4 text-muted-foreground">
                I specialize in front-end development with a strong focus on the React ecosystem, particularly Next.js. I'm also deeply interested in 3D graphics on the web and enjoy experimenting with technologies like Three.js to create immersive user interfaces. My goal is to not just build websites, but to craft memorable digital experiences.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
