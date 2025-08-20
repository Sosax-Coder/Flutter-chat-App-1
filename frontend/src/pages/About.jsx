import React from 'react';
import { Button } from '../components/ui/button';
import { Users, Target, Award, Globe, ArrowRight, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '1000+', label: 'Projects Delivered', icon: Target },
    { number: '300+', label: 'Global Clients', icon: Globe },
    { number: '50+', label: 'Expert Team', icon: Users },
    { number: '99%', label: 'Client Satisfaction', icon: Award }
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions that give our clients a competitive advantage.',
      icon: Target
    },
    {
      title: 'Quality Excellence',
      description: 'Every project undergoes rigorous quality assurance to ensure we deliver nothing short of exceptional results.',
      icon: Award
    },
    {
      title: 'Client Partnership',
      description: 'We build long-term partnerships with our clients, understanding their business to deliver tailored solutions.',
      icon: Users
    },
    {
      title: 'Global Reach',
      description: 'With teams across multiple countries, we provide round-the-clock support and diverse expertise.',
      icon: Globe
    }
  ];

  const team = [
    {
      name: 'Alex Rodriguez',
      position: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Visionary leader with 15+ years in software development and business strategy.'
    },
    {
      name: 'Sarah Chen',
      position: 'CTO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332c1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Technical expert specializing in scalable architecture and emerging technologies.'
    },
    {
      name: 'Michael Johnson',
      position: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Creative director with expertise in UI/UX design and user experience optimization.'
    },
    {
      name: 'Emily Davis',
      position: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Experienced project manager ensuring seamless delivery and client satisfaction.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">Nexiby</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              We are a team of passionate developers, designers, and strategists committed to transforming businesses through innovative digital solutions. Since our founding, we've helped startups and enterprises achieve their goals through cutting-edge technology.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full">
              Get In Touch <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 group-hover:bg-blue-600 transition-colors">
                    <IconComponent className="text-blue-600 group-hover:text-white transition-colors" size={32} />
                  </div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Nexiby was founded with a simple mission: to bridge the gap between innovative technology and business success. What started as a small team of developers has grown into a global company serving clients across industries.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our journey has been marked by continuous learning, adaptation to emerging technologies, and an unwavering commitment to client success. Today, we're proud to be trusted partners to over 300 global brands.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="text-blue-600 mr-3" size={20} />
                  <span className="text-gray-700">Founded in 2019 with a vision for digital transformation</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-blue-600 mr-3" size={20} />
                  <span className="text-gray-700">Expanded globally with teams across multiple countries</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-blue-600 mr-3" size={20} />
                  <span className="text-gray-700">Delivered 1000+ successful projects across industries</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Our office and team"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape how we work with our clients and each other.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 group-hover:bg-blue-600 transition-colors">
                    <IconComponent className="text-blue-600 group-hover:text-white transition-colors" size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced leaders bring together decades of expertise in technology, design, and business strategy.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl opacity-90 leading-relaxed">
                To empower businesses of all sizes with innovative digital solutions that drive growth, enhance efficiency, and create exceptional user experiences. We believe technology should be a catalyst for success, not a barrier.
              </p>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-xl opacity-90 leading-relaxed">
                To be the global leader in digital transformation, setting new standards for innovation, quality, and client success. We envision a future where every business can leverage cutting-edge technology to reach its full potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Work Together?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg">
              Start Your Project <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-full text-lg">
              Schedule a Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;