import React from 'react';
import { Button } from '../components/ui/button';
import { Code, Smartphone, Globe, ShoppingCart, Palette, Wrench, Search, BarChart, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Software Development Services',
      description: 'Custom web applications, SaaS platforms, and enterprise solutions built with modern technologies and best practices.',
      features: [
        'Full-stack web development',
        'API development & integration',
        'Cloud-native applications',
        'Microservices architecture',
        'Real-time applications',
        'Database design & optimization'
      ],
      technologies: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker']
    },
    {
      icon: Globe,
      title: 'Custom WordPress Development Services',
      description: 'Professional WordPress websites with custom themes, plugins, and optimized performance for your business needs.',
      features: [
        'Custom theme development',
        'Plugin development',
        'WooCommerce integration',
        'Performance optimization',
        'SEO optimization',
        'Security hardening'
      ],
      technologies: ['WordPress', 'PHP', 'MySQL', 'Elementor', 'WooCommerce', 'jQuery']
    },
    {
      icon: ShoppingCart,
      title: 'Custom Shopify Development Services',
      description: 'High-converting Shopify stores with custom themes, apps, and integrations to maximize your e-commerce success.',
      features: [
        'Custom Shopify themes',
        'Private app development',
        'Payment gateway integration',
        'Inventory management',
        'Multi-channel selling',
        'Analytics & reporting'
      ],
      technologies: ['Shopify', 'Liquid', 'JavaScript', 'REST API', 'GraphQL', 'Shopify Plus']
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps Development Services',
      description: 'Native and cross-platform mobile applications that provide exceptional user experiences across iOS and Android.',
      features: [
        'Native iOS development',
        'Native Android development',
        'Cross-platform Flutter apps',
        'React Native development',
        'App Store optimization',
        'Push notifications'
      ],
      technologies: ['Swift', 'Kotlin', 'Flutter', 'React Native', 'Firebase', 'GraphQL']
    },
    {
      icon: Palette,
      title: 'UI/UX Design Services',
      description: 'User-centered design solutions that create engaging, intuitive, and conversion-focused digital experiences.',
      features: [
        'User research & analysis',
        'Wireframing & prototyping',
        'Visual design systems',
        'Responsive design',
        'Usability testing',
        'Design system creation'
      ],
      technologies: ['Figma', 'Sketch', 'Adobe XD', 'Principle', 'InVision', 'Zeplin']
    },
    {
      icon: BarChart,
      title: 'Graphic Design Services',
      description: 'Creative visual solutions including branding, marketing materials, and digital assets that make your brand stand out.',
      features: [
        'Brand identity design',
        'Logo design & branding',
        'Marketing materials',
        'Web graphics & icons',
        'Print design',
        'Social media graphics'
      ],
      technologies: ['Adobe Creative Suite', 'Figma', 'Canva', 'Sketch', 'CorelDRAW', 'Blender']
    },
    {
      icon: Search,
      title: 'Search Engine Optimization Services',
      description: 'Comprehensive SEO strategies to improve your website\'s visibility, organic traffic, and search engine rankings.',
      features: [
        'Technical SEO audit',
        'On-page optimization',
        'Content optimization',
        'Link building strategies',
        'Local SEO optimization',
        'Performance monitoring'
      ],
      technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Screaming Frog', 'GTM']
    },
    {
      icon: Wrench,
      title: 'Maintenance & Support Services',
      description: 'Ongoing maintenance, updates, and support to ensure your digital solutions continue to perform optimally.',
      features: [
        'Regular updates & patches',
        '24/7 monitoring',
        'Performance optimization',
        'Security updates',
        'Bug fixes & improvements',
        'Technical support'
      ],
      technologies: ['AWS', 'New Relic', 'DataDog', 'Jenkins', 'Git', 'Docker']
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your business goals, target audience, and project requirements through detailed consultation.'
    },
    {
      step: '02',
      title: 'Design & Strategy',
      description: 'Our team creates wireframes, mockups, and technical specifications to establish a clear roadmap for development.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'We build your solution using agile methodology, with regular testing and quality assurance throughout the process.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'After thorough testing, we launch your project and provide ongoing support to ensure optimal performance.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-blue-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              From custom software development to digital marketing, we provide comprehensive solutions that help businesses thrive in the digital landscape. Our expert team delivers high-quality services tailored to your specific needs.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full">
              Get Started Today <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <IconComponent className="text-blue-600" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center">
                          <CheckCircle className="text-blue-600 mr-2 flex-shrink-0" size={16} />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full">
                    Learn More
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Development Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology to ensure your project is delivered on time, within budget, and exceeds expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Nexiby?</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Expert Team</h4>
                    <p className="text-gray-600">Our team consists of experienced developers, designers, and strategists with proven track records.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h4>
                    <p className="text-gray-600">We use the latest technologies and best practices to build scalable, secure, and performant solutions.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Transparent Communication</h4>
                    <p className="text-gray-600">Regular updates, clear timelines, and open communication throughout the project lifecycle.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Post-Launch Support</h4>
                    <p className="text-gray-600">Comprehensive support and maintenance services to ensure your solution continues to perform optimally.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Team working on development"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss your requirements and see how our services can help transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg">
              Get Free Quote <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;