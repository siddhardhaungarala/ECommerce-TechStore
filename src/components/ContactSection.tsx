
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const ContactSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const element = document.getElementById('contact');
      if (element) {
        const rect = element.getBoundingClientRect();
        setIsVisible(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Parallax background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <div className="absolute top-10 left-1/4 w-72 h-72 bg-gradient-to-br from-primary to-electric-500 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-gradient-to-br from-electric-500 to-neon-500 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground via-primary to-electric-500 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to start your next project? Let's create something amazing together.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className={`bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-500 ${
              isVisible ? 'animate-fade-in' : 'opacity-0 translate-x-10'
            }`}>
              <CardHeader>
                <CardTitle className="text-2xl bg-gradient-to-r from-primary to-electric-500 bg-clip-text text-transparent">
                  Send us a message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" className="bg-background/50" />
                  <Input placeholder="Last Name" className="bg-background/50" />
                </div>
                <Input placeholder="Email Address" type="email" className="bg-background/50" />
                <Input placeholder="Subject" className="bg-background/50" />
                <Textarea placeholder="Your Message" rows={5} className="bg-background/50" />
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-electric-500 hover:from-primary/80 hover:to-electric-500/80 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
                  size="lg"
                >
                  Send Message
                </Button>
              </CardContent>
            </Card>

            <div className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-10'
            }`}>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-primary">Office Location</h3>
                  <p className="text-muted-foreground">
                    123 Innovation Street<br />
                    Tech District, TD 12345<br />
                    Digital City
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-electric-500">Contact Info</h3>
                  <p className="text-muted-foreground">
                    Email: hello@techflow.com<br />
                    Phone: +1 (555) 123-4567<br />
                    Support: 24/7 Available
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-neon-500">Business Hours</h3>
                  <p className="text-muted-foreground">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
