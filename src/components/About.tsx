import { Code, Briefcase, GraduationCap, Award, TrendingUp, Users, Coffee, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import { AnimatedHeader } from './AnimatedHeader';
import { motion, useMotionValue, useTransform, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

function CountUpAnimation({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return <span ref={nodeRef}>{count}</span>;
}

export function About() {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code following best practices',
    },
    {
      icon: Briefcase,
      title: 'Problem Solver',
      description: 'Passionate about solving complex problems with creative solutions',
    },
    {
      icon: GraduationCap,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and frameworks',
    },
    {
      icon: Award,
      title: 'Team Player',
      description: 'Collaborative approach to building great products together',
    },
  ];

  const stats = [
    { icon: Calendar, value: 2, suffix: '+', label: 'Years Experience' },
    { icon: Briefcase, value: 10, suffix: '+', label: 'Projects Completed' },
    { icon: Users, value: 5, suffix: '+', label: 'Happy Clients' },
    { icon: Coffee, value: 1000, suffix: '+', label: 'Cups of Coffee' },
  ];

  const timeline = [
    {
      year: 'Oct 2023 – Oct 2025',
      title: 'Mobile Application Developer',
      company: 'Clayfin Technologies',
      description:
        'Specialized in developing secure banking mobile applications. Maintained high code quality standards and implemented complex financial features. Expertise in AES and RSA encryption methods for secure banking data.',
    },
    {
      year: 'Aug 2023 – Oct 2025',
      title: 'Software Engineer',
      company: 'doodleblue Innovations',
      description: 'Worked on cross-platform apps using React.js and React Native. Implemented UI components and collaborated on scalable features.'
    },
    {
      year: 'Jan 2023 – Aug 2023',
      title: 'React Developer (Intern)',
      company: 'doodleblue Innovations',
      description: 'Contributed to responsive web UIs using React and CSS. Collaborated on frontend enhancements and bug fixing.'
    },
  ];

  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedHeader text="About Me" style="gradient" />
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
            I'm a Software Engineer at Clayfin Technologies with over 2 years of experience.
            Specializing in React.js and React Native, I build scalable web and mobile applications
            with a focus on clean URLs and exceptional user experiences.
          </motion.p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="relative group"
              >
                <Card className="p-6 text-center border-border hover:border-primary/40 transition-all duration-300 bg-gradient-to-br from-background to-muted/30 relative overflow-hidden">
                  {/* Animated background on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative z-10">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <div className="text-4xl font-bold text-primary mb-2">
                      <CountUpAnimation end={stat.value} />
                      {stat.suffix}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <Card className="p-6 h-full border-border hover:border-primary/40 transition-all duration-300 bg-gradient-to-br from-background to-muted/30">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </motion.div>
                  <h3 className="mb-2">{highlight.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {highlight.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Journey Section with Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-semibold bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
              My Journey
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              My journey in software development began with a curiosity about how things work on the web.
              Over the years, I've honed my skills across the full development stack, from crafting
              intuitive user interfaces to architecting robust backend systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in continuous learning and staying updated with the latest technologies.
              Each project is an opportunity to push boundaries and deliver exceptional results that
              exceed expectations.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="flex gap-3 pt-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-primary/10 border border-primary/20 rounded-lg"
              >
                <TrendingUp className="w-5 h-5 text-primary inline mr-2" />
                <span className="text-primary font-semibold">Always Improving</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative pl-12"
                >
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                    viewport={{ once: true }}
                    className="absolute left-2 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background"
                  />

                  <Card className="p-4 border-border hover:border-primary/40 transition-all duration-300 bg-gradient-to-br from-background to-muted/30">
                    <div className="text-xs text-primary font-semibold mb-1">{item.year}</div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <div className="text-sm text-primary/80 mb-2">{item.company}</div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}