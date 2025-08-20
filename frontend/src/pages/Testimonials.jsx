import React from 'react';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO',
      company: 'TechStart Inc.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332c1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'Nexiby delivered an exceptional SaaS platform that exceeded our expectations. Their team\'s expertise in full-stack development is remarkable. The project was completed on time and within budget.',
      project: 'SaaS Platform Development',
      location: 'San Francisco, CA',
      featured: true
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'CTO',
      company: 'Digital Solutions Ltd.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'The mobile app they developed for us has been a game-changer. Excellent communication throughout the project and delivery was ahead of schedule. Highly recommend their mobile development services.',
      project: 'Mobile App Development',
      location: 'New York, NY',
      featured: true
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      position: 'Founder',
      company: 'E-commerce Pro',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'Our Shopify store\'s performance improved dramatically after their optimization. The team understood our business needs and delivered a solution that increased our conversion rate by 40%.',
      project: 'Shopify Store Development',
      location: 'Austin, TX',
      featured: true
    },
    {
      id: 4,
      name: 'David Park',
      position: 'Marketing Director',
      company: 'Growth Agency',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'Professional, reliable, and incredibly talented. Nexiby transformed our outdated website into a modern, responsive platform that our clients love. The results speak for themselves.',
      project: 'WordPress Website Redesign',
      location: 'Los Angeles, CA',
      featured: false
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      position: 'Product Manager',
      company: 'Innovation Hub',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'The UI/UX design work was outstanding. They took our complex requirements and created an intuitive, beautiful interface that our users absolutely love. Attention to detail is incredible.',
      project: 'UI/UX Design & Development',
      location: 'Seattle, WA',
      featured: false
    },
    {
      id: 6,
      name: 'James Wilson',
      position: 'Startup Founder',
      company: 'NextGen Solutions',
      image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'From concept to launch, Nexiby was with us every step of the way. Their technical expertise and business understanding helped us build a product that our customers truly value.',
      project: 'Custom Software Development',
      location: 'Boston, MA',
      featured: true
    },
    {
      id: 7,
      name: 'Maria Garcia',
      position: 'Operations Manager',
      company: 'Healthcare Plus',
      image: 'https://images.unsplash.com/photo-1559941170-e945e2e3bcc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'The healthcare management system they built for us has streamlined our operations significantly. Patient satisfaction has increased and our staff is much more efficient.',
      project: 'Healthcare Management System',
      location: 'Chicago, IL',
      featured: false
    },
    {
      id: 8,
      name: 'Robert Kim',
      position: 'E-commerce Director',
      company: 'Fashion Forward',
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'Our online sales increased by 60% after the website redesign. The new platform is fast, user-friendly, and perfectly captures our brand aesthetic. Couldn\'t be happier!',
      project: 'E-commerce Website Development',
      location: 'Miami, FL',
      featured: false
    },
    {
      id: 9,
      name: 'Jennifer Walsh',
      position: 'Tech Lead',
      company: 'FinTech Innovations',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      content: 'Security and performance were our top priorities, and Nexiby delivered on both fronts. The financial application they built meets all compliance requirements and performs flawlessly.',
      project: 'Financial Application Development',
      location: 'Denver, CO',
      featured: true
    }
  ];

  const stats = [
    { number: '99%', label: 'Client Satisfaction Rate' },
    { number: '300+', label: 'Happy Clients Worldwide' },
    { number: '1000+', label: 'Successful Projects' },
    { number: '24/7', label: 'Support Available' }
  ];

  const industries = [
    { name: 'Healthcare', count: '45+ Projects' },
    { name: 'E-commerce', count: '120+ Projects' },
    { name: 'FinTech', count: '38+ Projects' },
    { name: 'Education', count: '67+ Projects' },
    { name: 'Real Estate', count: '52+ Projects' },
    { name: 'SaaS', count: '89+ Projects' }
  ];

  const featuredTestimonials = testimonials.filter(t => t.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Client <span className="text-blue-600">Testimonials</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Don't just take our word for it. Here's what our satisfied clients have to say about working with Nexiby and the results we've delivered for their businesses.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <Star className="mr-2 text-yellow-400 fill-current" size={16} />
                4.9/5 Average Rating
              </div>
              <div className="flex items-center">
                <Quote className="mr-2" size={16} />
                300+ Client Reviews
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Client Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Success stories from clients who transformed their businesses with our solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredTestimonials.slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border">
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current mr-1" size={20} />
                  ))}
                </div>
                
                <div className="relative mb-6">
                  <Quote className="absolute -top-2 -left-2 text-blue-200" size={24} />
                  <p className="text-gray-700 italic leading-relaxed pl-6">
                    "{testimonial.content}"
                  </p>
                </div>
                
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-blue-600 text-sm font-medium">{testimonial.position}</p>
                    <p className="text-gray-500 text-sm">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Project: {testimonial.project}</span>
                    <span className="text-gray-500">{testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Read more success stories and experiences from our diverse client base across various industries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current mr-1" size={16} />
                  ))}
                  {testimonial.featured && (
                    <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                
                <p className="text-gray-700 mb-6 line-clamp-4">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover mr-3"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
                    <p className="text-blue-600 text-xs">{testimonial.position}</p>
                    <p className="text-gray-500 text-xs">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 border-t pt-3">
                  <div className="flex justify-between">
                    <span>Project: {testimonial.project}</span>
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our expertise spans across multiple industries, helping businesses of all sizes achieve their digital transformation goals.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:bg-blue-50 hover:border-blue-200 border border-transparent transition-colors">
                <h3 className="font-semibold text-gray-900 mb-2">{industry.name}</h3>
                <p className="text-blue-600 text-sm font-medium">{industry.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonial Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Video Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch our clients share their experiences working with Nexiby and the impact our solutions had on their businesses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-video bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                <Button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white border-2 border-white px-8 py-3">
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                  </svg>
                  Play Video
                </Button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Sarah Johnson - TechStart Inc.</h3>
                <p className="text-gray-600 mb-4">"How Nexiby transformed our startup into a scalable SaaS platform"</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>5:32</span>
                  <span className="mx-2">•</span>
                  <span>SaaS Development Case Study</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-video bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center">
                <Button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white border-2 border-white px-8 py-3">
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                  </svg>
                  Play Video
                </Button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Michael Chen - Digital Solutions</h3>
                <p className="text-gray-600 mb-4">"The mobile app that revolutionized our customer engagement"</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>4:18</span>
                  <span className="mx-2">•</span>
                  <span>Mobile App Success Story</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our Success Stories?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how we can help transform your business with innovative digital solutions that deliver real results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg">
              Start Your Project Today
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;