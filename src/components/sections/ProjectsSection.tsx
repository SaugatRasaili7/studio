import { ProjectCard } from '../ProjectCard';

const projects = [
  {
    title: '3D Portfolio Website',
    description: 'An interactive portfolio built with Next.js, Tailwind CSS, and Three.js, featuring smooth animations and a dark, neon theme.',
    imageUrl: 'https://placehold.co/600x400.png',
    tags: ['Next.js', 'Three.js', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    aiHint: 'website user interface'
  },
  {
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce site with features like product browsing, shopping cart, and checkout process.',
    imageUrl: 'https://placehold.co/600x400.png',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    aiHint: 'online shopping'
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'A dynamic dashboard for visualizing complex datasets using D3.js, providing interactive charts and graphs.',
    imageUrl: 'https://placehold.co/600x400.png',
    tags: ['React', 'D3.js', 'Data APIs'],
    liveUrl: '#',
    githubUrl: '#',
    aiHint: 'charts graphs'
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-background/70 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">My Work</h2>
          <p className="mt-4 text-lg text-muted-foreground">A selection of projects I'm proud of.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
