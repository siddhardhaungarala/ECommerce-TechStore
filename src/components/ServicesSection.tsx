
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    title: "Web Development",
    description: "Modern, responsive websites built with cutting-edge technologies",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop",
    gradient: "from-primary to-electric-500"
  },
  {
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for all devices",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
    gradient: "from-electric-500 to-neon-500"
  },
  {
    title: "Cloud Solutions",
    description: "Scalable infrastructure and cloud-native applications",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop",
    gradient: "from-neon-500 to-primary"
  },
  {
    title: "AI Integration",
    description: "Intelligent solutions powered by machine learning and AI",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400&h=300&fit=crop",
    gradient: "from-primary via-electric-500 to-neon-500"
  }
];

export const ServicesSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const element = document.getElementById('services');
      if (element) {
        const rect = element.getBoundingClientRect();
        setIsVisible(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="services" className="py-20 relative overflow-hidden bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Parallax background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        >
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-electric-500 to-neon-500 rounded-full blur-3xl"></div>
          <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-primary to-electric-400 rounded-full blur-2xl"></div>
        </div>

        <div className="relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground via-primary to-electric-500 bg-clip-text text-transparent">
                Our Services
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive solutions tailored to transform your digital presence and drive innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card 
                key={service.title}
                className={`group hover:scale-105 transition-all duration-500 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 hover:shadow-2xl hover:shadow-primary/10 ${
                  isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
