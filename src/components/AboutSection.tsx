
import { useEffect, useState } from 'react';

export const AboutSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const element = document.getElementById('about');
      if (element) {
        const rect = element.getBoundingClientRect();
        setIsVisible(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Parallax background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        >
          <div className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-br from-primary to-electric-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground via-primary to-electric-500 bg-clip-text text-transparent">
                About Our Vision
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're pioneering the next generation of digital experiences through cutting-edge technology and innovative design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop" 
                  alt="Technology" 
                  className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              </div>
            </div>

            <div className={`space-y-6 transition-all duration-1000 delay-500 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-10'}`}>
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 p-6 rounded-xl hover:bg-card/70 transition-all duration-300 hover:scale-105">
                <h3 className="text-2xl font-semibold mb-3 text-primary">Innovation First</h3>
                <p className="text-muted-foreground">
                  We believe in pushing boundaries and exploring new possibilities in technology to create solutions that matter.
                </p>
              </div>

              <div className="bg-card/50 backdrop-blur-sm border border-border/50 p-6 rounded-xl hover:bg-card/70 transition-all duration-300 hover:scale-105">
                <h3 className="text-2xl font-semibold mb-3 text-electric-500">User-Centric Design</h3>
                <p className="text-muted-foreground">
                  Every pixel, every interaction is crafted with the user in mind, ensuring seamless and delightful experiences.
                </p>
              </div>

              <div className="bg-card/50 backdrop-blur-sm border border-border/50 p-6 rounded-xl hover:bg-card/70 transition-all duration-300 hover:scale-105">
                <h3 className="text-2xl font-semibold mb-3 text-neon-500">Future Ready</h3>
                <p className="text-muted-foreground">
                  Built with tomorrow's technology today, our solutions are designed to scale and evolve with your needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
