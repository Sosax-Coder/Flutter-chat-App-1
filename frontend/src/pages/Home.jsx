import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Users, Award, Target } from 'lucide-react';

const Home = () => {
  const stats = [
    { number: '1000+', label: 'Projects Completed' },
    { number: '300+', label: 'Global Brands' },
    { number: '50+', label: 'Expert Developers' },
    { number: '5+', label: 'Years Experience' }
  ];

  const services = [
    {
      title: 'Custom Software Development',
      description: 'Scalable web applications, SaaS platforms, and automation tools designed to streamline business operations.',
      features: ['Full-stack Development', 'API Integration', 'Cloud Solutions', 'Enterprise Applications']
    },
    {
      title: 'Mobile App Development',
      description: 'High-performance Android and iOS applications built with Flutter for seamless cross-platform experiences.',
      features: ['Native iOS Apps', 'Android Applications', 'Cross-platform Flutter', 'App Store Optimization']
    },
    {
      title: 'WordPress Development',
      description: 'Fully responsive, fast-loading websites utilizing Elementor, custom themes, or raw coding for flexibility.',
      features: ['Custom Themes', 'Plugin Development', 'E-commerce Integration', 'Performance Optimization']
    },
    {
      title: 'Shopify Development',
      description: 'Professional Shopify stores crafted to maximize conversions with custom features and integrations.',
      features: ['Custom Themes', 'App Development', 'Payment Integration', 'Inventory Management']
    },
    {
      title: 'UI/UX Design',
      description: 'Intuitive and visually appealing interfaces aimed at enhancing user engagement across platforms.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design']
    },
    {
      title: 'SaaS Development',
      description: 'Full-stack SaaS solutions covering user onboarding, subscriptions, and scalable backend architecture.',
      features: ['Multi-tenant Architecture', 'Subscription Management', 'Analytics Dashboard', 'API Development']
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CEO, TechStart Inc.',
      content: 'Nexiby delivered an exceptional SaaS platform that exceeded our expectations. Their team\'s expertise in full-stack development is remarkable.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      position: 'CTO, Digital Solutions',
      content: 'The mobile app they developed for us has been a game-changer. Excellent communication and delivery on time.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      position: 'Founder, E-commerce Pro',
      content: 'Our Shopify store\'s performance improved dramatically after their optimization. Highly recommend their services.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Innovative Software, App & Web Development Solutions Built to{' '}
                <span className="text-blue-600">Accelerate Your Business</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Empowering startups and enterprises with scalable technologies, modern design, and result-driven systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg">
                  Get Started <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button variant="outline" size="lg" className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-8 py-4 rounded-full text-lg">
                  See Our Work <ArrowRight className="ml-2" size={20} />
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Professional team collaboration"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">TRUSTED BY 300+ GLOBAL BRANDS</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Comprehensive Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to launch, we provide end-to-end development solutions that drive business growth and deliver exceptional user experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <CheckCircle className="text-blue-600 mr-3 flex-shrink-0" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Team collaboration"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nexiby Delivering Future Ready Tech with Impact
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At Nexiby LLC, we specialize in custom software, mobile apps, WordPress websites, Shopify eCommerce stores, and UI/UX design. Whether you're launching a startup or scaling an enterprise, we design and build digital solutions that deliver measurable value.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <Target className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Result-Driven Approach</h4>
                    <p className="text-gray-600 text-sm">We focus on delivering solutions that drive real business outcomes.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Expert Team</h4>
                    <p className="text-gray-600 text-sm">Our skilled developers and designers bring years of experience.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Quality Assurance</h4>
                    <p className="text-gray-600 text-sm">We maintain high standards throughout the development process.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">On-Time Delivery</h4>
                    <p className="text-gray-600 text-sm">We respect deadlines and deliver projects as promised.</p>
                  </div>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full">
                Let's Talk <ArrowRight className="ml-2" size={18} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our work.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss your project and see how we can help you achieve your goals with cutting-edge technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg">
              Get Free Consultation <ArrowRight className="ml-2" size={20} />
            </Button>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg">
                View Our Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;