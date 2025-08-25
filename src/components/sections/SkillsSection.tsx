import { Card, CardContent } from '../ui/card';
import { Code, Laptop, Server, Database, BrainCircuit, PenTool } from 'lucide-react';

const skills = [
  { name: 'JavaScript', icon: <Code className="h-10 w-10 glowing-icon" /> },
  { name: 'React', icon: <Laptop className="h-10 w-10 glowing-icon" /> },
  { name: 'Next.js', icon: <Server className="h-10 w-10 glowing-icon" /> },
  { name: 'TypeScript', icon: <Code className="h-10 w-10 glowing-icon" /> },
  { name: 'Node.js', icon: <Server className="h-10 w-10 glowing-icon" /> },
  { name: 'Tailwind CSS', icon: <PenTool className="h-10 w-10 glowing-icon" /> },
  { name: 'Three.js', icon: <BrainCircuit className="h-10 w-10 glowing-icon" /> },
  { name: 'SQL & NoSQL', icon: <Database className="h-10 w-10 glowing-icon" /> },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">My Skillset</h2>
          <p className="mt-4 text-lg text-muted-foreground">Technologies I use to build powerful web applications.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map(skill => (
            <Card key={skill.name} className="flex flex-col items-center justify-center p-6 text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/30">
              <CardContent className="p-0">
                {skill.icon}
                <p className="mt-4 font-semibold">{skill.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
