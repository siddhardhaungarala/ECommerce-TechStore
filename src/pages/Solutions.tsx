
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowRight } from 'lucide-react';

const solutions = [
  {
    id: 1,
    title: "Enterprise Tech Stack",
    description: "Complete technology infrastructure for large organizations",
    features: ["Cloud Infrastructure", "Security Solutions", "24/7 Support", "Scalable Architecture"],
    price: "Custom",
    popular: true,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Startup Package",
    description: "Essential tools and services for growing startups",
    features: ["Basic Infrastructure", "Development Tools", "Technical Consulting", "Growth Support"],
    price: "$499/month",
    popular: false,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Digital Transformation",
    description: "Complete digital overhaul for traditional businesses",
    features: ["Legacy System Migration", "Process Automation", "Staff Training", "Ongoing Support"],
    price: "Custom",
    popular: false,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  }
];

const Solutions = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary via-electric-500 to-neon-500 bg-clip-text text-transparent">
            Technology Solutions
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Comprehensive solutions tailored to your business needs, from startups to enterprise-level organizations.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {solutions.map((solution, index) => (
          <Card 
            key={solution.id}
            className={`group hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in ${
              solution.popular ? 'ring-2 ring-primary' : ''
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {solution.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
            )}
            
            <div className="relative overflow-hidden rounded-t-lg">
              <img 
                src={solution.image} 
                alt={solution.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>

            <CardHeader>
              <CardTitle className="text-xl group-hover:text-primary transition-colors">
                {solution.title}
              </CardTitle>
              <p className="text-muted-foreground">{solution.description}</p>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                {solution.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">{solution.price}</span>
                </div>
                <Button className="w-full group">
                  Get Started
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Card className="bg-gradient-to-r from-primary/10 via-electric-500/10 to-neon-500/10 border-primary/20">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
            <p className="text-muted-foreground mb-6">
              Our team can create a tailored solution that perfectly fits your unique requirements.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-electric-500">
              Contact Our Experts
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Solutions;
