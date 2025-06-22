
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b2fd?w=300&h=300&fit=crop&crop=face",
    bio: "Visionary leader with 15+ years in tech innovation"
  },
  {
    name: "Michael Chen",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "Tech architect specializing in scalable solutions"
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    bio: "Creative designer focused on user experience"
  }
];

const values = [
  {
    title: "Innovation",
    description: "We constantly push the boundaries of what's possible in technology.",
    icon: "🚀"
  },
  {
    title: "Quality",
    description: "Every product undergoes rigorous testing to ensure excellence.",
    icon: "⭐"
  },
  {
    title: "Sustainability",
    description: "Committed to environmentally responsible business practices.",
    icon: "🌱"
  },
  {
    title: "Customer First",
    description: "Your success is our success. We're here to support your journey.",
    icon: "❤️"
  }
];

const About = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary via-electric-500 to-neon-500 bg-clip-text text-transparent">
            About TechStore
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          We're passionate about bringing cutting-edge technology to everyone, 
          making innovation accessible and transforming how people interact with technology.
        </p>
      </div>

      {/* Story Section */}
      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="text-muted-foreground">
            Founded in 2020, TechStore began with a simple mission: to make advanced technology 
            accessible to everyone. What started as a small startup has grown into a trusted 
            platform serving thousands of customers worldwide.
          </p>
          <p className="text-muted-foreground">
            We believe that technology should enhance lives, not complicate them. That's why 
            we carefully curate each product in our catalog, ensuring it meets our high 
            standards for quality, innovation, and user experience.
          </p>
          <div className="flex gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">10k+ Happy Customers</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">500+ Products</Badge>
          </div>
        </div>
        
        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" 
            alt="Our team working together" 
            className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card 
              key={value.title}
              className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card 
              key={member.name}
              className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <Card className="bg-gradient-to-r from-primary/10 via-electric-500/10 to-neon-500/10 border-primary/20 animate-fade-in">
        <CardContent className="p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            To democratize access to cutting-edge technology, empowering individuals and 
            businesses to achieve their full potential through innovative solutions that 
            are both powerful and accessible.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default About;
