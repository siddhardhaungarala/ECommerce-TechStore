
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowRight, Wrench, Shield, Zap, Users } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Technical Setup & Installation",
    description: "Professional installation and setup of your new technology products",
    icon: Wrench,
    features: ["Device configuration", "Software installation", "Network setup", "Data transfer"],
    price: "Starting at $99",
    duration: "1-2 hours",
    popular: false
  },
  {
    id: 2,
    title: "Extended Warranty Protection",
    description: "Comprehensive coverage beyond manufacturer warranty",
    icon: Shield,
    features: ["Accident protection", "Priority repair service", "Replacement guarantee", "24/7 support"],
    price: "Starting at $29/year",
    duration: "Up to 3 years",
    popular: true
  },
  {
    id: 3,
    title: "Performance Optimization",
    description: "Boost your device performance and extend its lifespan",
    icon: Zap,
    features: ["System cleanup", "Performance tuning", "Software updates", "Security optimization"],
    price: "Starting at $79",
    duration: "30-60 minutes",
    popular: false
  },
  {
    id: 4,
    title: "Personal Tech Training",
    description: "One-on-one training to master your new technology",
    icon: Users,
    features: ["Personalized sessions", "Hands-on learning", "Follow-up support", "Custom guides"],
    price: "Starting at $89/hour",
    duration: "Flexible",
    popular: false
  }
];

const serviceCategories = [
  {
    title: "Device Setup",
    description: "Get your new devices up and running quickly",
    services: ["Smartphone configuration", "Computer setup", "Smart home installation", "Network configuration"]
  },
  {
    title: "Maintenance",
    description: "Keep your technology running at peak performance",
    services: ["System optimization", "Software updates", "Security checkups", "Performance tuning"]
  },
  {
    title: "Support",
    description: "Expert help when you need it most",
    services: ["Technical troubleshooting", "Remote assistance", "Training sessions", "Consultation"]
  },
  {
    title: "Protection",
    description: "Safeguard your technology investment",
    services: ["Extended warranties", "Accident protection", "Data backup", "Security solutions"]
  }
];

const Services = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary via-electric-500 to-neon-500 bg-clip-text text-transparent">
            Our Services
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Beyond selling great products, we provide comprehensive services to ensure 
          you get the most out of your technology investment.
        </p>
      </div>

      {/* Featured Services */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Card 
              key={service.id}
              className={`hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in ${
                service.popular ? 'ring-2 ring-primary' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="h-8 w-8 text-primary" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <p className="text-muted-foreground">{service.description}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Price:</span>
                    <span className="text-lg font-bold text-primary">{service.price}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Duration:</span>
                    <span className="text-muted-foreground">{service.duration}</span>
                  </div>
                </div>

                <Button className="w-full group">
                  Book Now
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Service Categories */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Service Categories</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((category, index) => (
            <Card 
              key={category.title}
              className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-lg">{category.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {category.services.map((service, idx) => (
                    <li key={idx} className="text-muted-foreground">{service}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-primary/10 via-electric-500/10 to-neon-500/10 border-primary/20 animate-fade-in">
        <CardContent className="p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Custom Service?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Have specific requirements? Our expert team can create a custom service 
            package tailored to your unique needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-primary to-electric-500">
              Contact Our Team
            </Button>
            <Button variant="outline" size="lg">
              View All Services
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Services;
