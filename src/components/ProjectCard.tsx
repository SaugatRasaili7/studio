"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Github, Link as LinkIcon } from 'lucide-react';
import { useRef } from 'react';
import type { MouseEvent } from 'react';

type Project = {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  aiHint: string;
};

export function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    
    const rotateX = (y / height) * -20;
    const rotateY = (x / width) * 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };
  
  const onMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div ref={cardRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} style={{ transition: 'transform 0.1s linear' }}>
          <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/50 cursor-pointer bg-card/50">
            <CardHeader className="p-0">
              <div className="relative h-48 w-full">
                <Image src={project.imageUrl} alt={project.title} layout="fill" objectFit="cover" data-ai-hint={project.aiHint} />
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle>{project.title}</CardTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">{project.title}</DialogTitle>
          <DialogDescription>
            {project.description}
          </DialogDescription>
        </DialogHeader>
        <div className="relative h-64 w-full mt-4 rounded-md overflow-hidden">
          <Image src={project.imageUrl} alt={project.title} layout="fill" objectFit="cover" data-ai-hint={project.aiHint} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
        </div>
        <div className="mt-6 flex gap-4">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <Button>
              <LinkIcon className="mr-2 h-4 w-4" /> Live Demo
            </Button>
          </a>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              <Github className="mr-2 h-4 w-4" /> View Code
            </Button>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
