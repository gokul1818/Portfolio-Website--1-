import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AnimatedHeader } from './AnimatedHeader';
import { motion } from 'motion/react';
import { Code2, Database, Server, Palette, Cloud } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      category: 'Core Stack',
      icon: Code2,
      skills: ['React', 'Node.js', 'TypeScript', 'Next.js'],
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      category: 'Backend',
      icon: Server,
      skills: ['Node.js', 'Express', 'Python', 'Django', 'PostgreSQL', 'MongoDB', 'REST APIs'],
      color: 'from-green-500/20 to-emerald-500/20',
    },
    {
      category: 'DevOps & Tools',
      icon: Cloud,
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux', 'Nginx', 'Firebase'],
      color: 'from-purple-500/20 to-pink-500/20',
    },
    {
      category: 'Other',
      icon: Palette,
      skills: ['Figma', 'UI/UX Design', 'Agile', 'Testing', 'GraphQL', 'WebSockets'],
      color: 'from-orange-500/20 to-red-500/20',
    },
  ];

  return (
    <div className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedHeader text="Skills & Expertise" style="gradient" />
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
            A comprehensive toolkit of modern technologies and frameworks to build
            exceptional digital experiences
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <Card className="p-8 h-full border-border hover:border-primary/40 transition-all duration-300 bg-gradient-to-br from-background to-muted/30 overflow-hidden relative group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />

                  {/* Animated corner accent */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="absolute top-4 right-4 w-16 h-16 rounded-full bg-primary/10 blur-2xl"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.5 }}
                        className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center"
                      >
                        <Icon className="w-6 h-6 text-primary" />
                      </motion.div>
                      <h3 className="text-2xl font-bold">{category.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1, rotate: 3 }}
                        >
                          <Badge
                            variant="secondary"
                            className="px-3 py-1.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}