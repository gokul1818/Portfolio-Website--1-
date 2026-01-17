import { ExternalLink, Github, X, Maximize2 } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AnimatedHeader } from './AnimatedHeader';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-background border-2 border-primary/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="relative">
          <div className="relative h-64 md:h-96 overflow-hidden rounded-t-2xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8 space-y-6">
            <div>
              <Badge className="mb-3">{project.category}</Badge>
              <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1.5">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div >
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [showModal, setShowModal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouse = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        onMouseMove={handleMouse}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          x.set(0);
          y.set(0);
        }}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="group cursor-pointer"
      >
        <Card className="overflow-hidden border-border hover:border-primary/40 transition-all duration-300 h-full bg-gradient-to-br from-background to-muted/30">
          <div className="relative overflow-hidden aspect-video bg-muted">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

            {/* Hover overlay with expand button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowModal(true)}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg flex items-center gap-2 font-semibold"
              >
                <Maximize2 className="w-5 h-5" />
                View Details
              </motion.button>
            </motion.div>

            {/* Category badge */}
            <div className="absolute top-4 left-4">
              <Badge className="backdrop-blur-sm bg-primary/90">
                {project.category}
              </Badge>
            </div>
          </div>

          <div className="p-6 space-y-4" style={{ transform: 'translateZ(50px)' }}>
            <h3 className="group-hover:text-primary transition-colors text-xl">
              {project.title}
            </h3>

            <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 3).map((tech, techIndex) => (
                <Badge key={techIndex} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
              {project.technologies.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{project.technologies.length - 3}
                </Badge>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              {/* Buttons removed */}
            </div>
          </div>
        </Card>
      </motion.div>

      {showModal && <ProjectModal project={project} onClose={() => setShowModal(false)} />}
    </>
  );
}

export function Projects() {
  const projects: Project[] = [
    {
      title: 'Comviva',
      description: 'AI-based template creation platform.',
      longDescription: 'An innovative AI-powered platform designed to streamline template creation processes. Leverages advanced algorithms to generate and optimize templates for various use cases, enhancing productivity and creativity.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'AI Integration', 'Node.js', 'Tailwind CSS'],
      githubUrl: 'https://github.com/gokul1818',
      liveUrl: '#',
      category: 'AI Platform',
    },
    {
      title: 'PFM Mobile Application SDK',
      description: 'Personal Finance Management SDK for banking applications.',
      longDescription: 'Developed a comprehensive Personal Finance Management (PFM) SDK that enables banking applications to provide financial insights, categorization, and budgeting tools to users. Focused on security, performance, and seamless integration.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React Native', 'TypeScript', 'Financial Data', 'Security'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'FinTech',
    },
    {
      title: 'Neuloot.com',
      description: 'A modern clothing based e-commerce platform.',
      longDescription: 'A trendy and user-friendly e-commerce platform for clothing. Features include a dynamic product catalog, secure checkout process, user profiles, and an intuitive shopping experience optimized for both web and mobile.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'Next.js', 'E-commerce', 'Payment Gateway'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'E-commerce',
    },
    {
      title: 'Medix',
      description: 'Application development for health services.',
      longDescription: 'A comprehensive healthcare application designed to improve patient services and management. Features include appointment scheduling, health record tracking, and tele-consultation capabilities.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React Native', 'Healthcare', 'Node.js', 'Secure API'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Mobile App',
    },
    {
      title: 'Velo Fleet',
      description: 'Truck booking application, similar to Ola/Uber.',
      longDescription: 'A logistics platform connecting shippers with truckers. Features real-time tracking, automated matching, and secure payments, streamlining the freight booking process similar to ride-sharing apps.',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React Native', 'Maps Integration', 'Real-time Tracking', 'Firebase'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Logistics',
    },
    {
      title: 'Sanchu Animal Hospital',
      description: 'Developed an e-commerce web application.',
      longDescription: 'A specialized e-commerce platform for animal healthcare products and services. Includes secure payment gateways, inventory management, and a user-friendly interface for pet owners.',
      image: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'Redux', 'Payment Gateway', 'Bootstrap'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'E-commerce',
    },
    {
      title: 'Boston Living',
      description: 'Developed a flats and apartments management web application.',
      longDescription: 'A property management solution for managing flats and apartments. Streamlines tenant management, rent collection, maintenance requests, and community communication.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'Node.js', 'Dashboard', 'Material UI'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Real Estate',
    },
    {
      title: 'DigiGrain Solutions',
      description: 'Developed a warehouse management web application.',
      longDescription: 'A comprehensive warehouse management system (WMS) for grain storage. Features inventory tracking, supply chain visibility, and reporting tools to optimize storage and distribution.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'Management Systems', 'Data Visualization', 'SCSS'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Management System',
    },
    {
      title: 'EDS',
      description: 'Developed a files and document management application.',
      longDescription: 'A secure electronic document system for efficient file management. Includes features for document storage, version control, access management, and secure sharing.',
      image: 'https://images.unsplash.com/photo-1618044733300-9472054094ee?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'Secure Storage', 'Role Management', 'Tailwind CSS'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Web App',
    },
  ];

  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedHeader text="Projects" style="gradient" />
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-muted-foreground max-w-3xl mx-auto text-lg"
          >
            A showcase of recent projects demonstrating my skills in building
            modern, responsive, and user-friendly applications
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button variant="outline" size="lg" className="border-primary/20 hover:border-primary/40" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Github className="h-5 w-5" />
              View All Projects on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}