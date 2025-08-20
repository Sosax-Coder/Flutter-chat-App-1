import React from 'react';
import { Button } from '../components/ui/button';
import { Code, Smartphone, Globe, ShoppingCart, Database, Cloud, ArrowRight, CheckCircle, Star, Download } from 'lucide-react';

const Products = () => {
  const products = [
    {
      id: 1,
      icon: Code,
      name: 'Nexiby CMS Pro',
      category: 'Content Management',
      description: 'A powerful, headless content management system built for modern web applications with advanced features and scalability.',
      features: [
        'Headless CMS Architecture',
        'RESTful & GraphQL APIs',
        'Multi-site Management',
        'Advanced User Roles',
        'Custom Field Types',
        'Built-in SEO Tools'
      ],
      pricing: {
        starter: '$29/month',
        professional: '$99/month',
        enterprise: 'Custom'
      },
      technologies: ['React', 'Node.js', 'MongoDB', 'GraphQL'],
      rating: 4.8,
      reviews: 124,
      status: 'Available',
      featured: true
    },
    {
      id: 2,
      icon: ShoppingCart,
      name: 'Nexiby E-commerce Suite',
      category: 'E-commerce Platform',
      description: 'Complete e-commerce solution with inventory management, payment processing, and advanced analytics for online businesses.',
      features: [
        'Multi-vendor Support',
        'Advanced Product Catalog',
        'Payment Gateway Integration',
        'Inventory Management',
        'Order Tracking System',
        'Analytics Dashboard'
      ],
      pricing: {
        starter: '$49/month',
        professional: '$149/month',
        enterprise: 'Custom'
      },
      technologies: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
      rating: 4.9,
      reviews: 89,
      status: 'Available',
      featured: true
    },
    {
      id: 3,
      icon: Smartphone,
      name: 'Nexiby Mobile Framework',
      category: 'Mobile Development',
      description: 'Cross-platform mobile development framework that enables rapid app development with native performance.',
      features: [
        'Cross-platform Development',
        'Native Performance',
        'UI Component Library',
        'State Management',
        'Push Notifications',
        'Offline Support'
      ],
      pricing: {
        starter: 'Free',
        professional: '$79/month',
        enterprise: '$299/month'
      },
      technologies: ['Flutter', 'React Native', 'Firebase', 'TypeScript'],
      rating: 4.7,
      reviews: 156,
      status: 'Available',
      featured: false
    },
    {
      id: 4,
      icon: Database,
      name: 'Nexiby Analytics Pro',
      category: 'Data Analytics',
      description: 'Advanced analytics platform providing real-time insights, custom dashboards, and predictive analytics for businesses.',
      features: [
        'Real-time Analytics',
        'Custom Dashboards',
        'Predictive Analytics',
        'Data Visualization',
        'Report Generation',
        'API Integration'
      ],
      pricing: {
        starter: '$39/month',
        professional: '$119/month',
        enterprise: 'Custom'
      },
      technologies: ['Python', 'React', 'D3.js', 'TensorFlow'],
      rating: 4.6,
      reviews: 73,
      status: 'Available',
      featured: false
    },
    {
      id: 5,
      icon: Cloud,
      name: 'Nexiby Cloud Platform',
      category: 'Cloud Infrastructure',
      description: 'Comprehensive cloud platform offering scalable hosting, database management, and deployment solutions.',
      features: [
        'Auto-scaling Infrastructure',
        'Database Management',
        'CI/CD Pipeline',
        'Load Balancing',
        'Security Monitoring',
        '99.9% Uptime SLA'
      ],
      pricing: {
        starter: '$19/month',
        professional: '$79/month',
        enterprise: 'Custom'
      },
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      rating: 4.8,
      reviews: 67,
      status: 'Beta',
      featured: true
    },
    {
      id: 6,
      icon: Globe,
      name: 'Nexiby Website Builder',
      category: 'Website Development',
      description: 'Drag-and-drop website builder with professional templates and advanced customization options for businesses.',
      features: [
        'Drag & Drop Builder',
        'Professional Templates',
        'Responsive Design',
        'SEO Optimization',
        'Form Builder',
        'Third-party Integrations'
      ],
      pricing: {
        starter: '$9/month',
        professional: '$29/month',
        enterprise: '$99/month'
      },
      technologies: ['React', 'Node.js', 'AWS', 'Stripe'],
      rating: 4.5,
      reviews: 203,
      status: 'Available',
      featured: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'saas', name: 'SaaS Platforms', count: 4 },
    { id: 'mobile', name: 'Mobile Solutions', count: 2 },
    { id: 'web', name: 'Web Applications', count: 3 },
    { id: 'enterprise', name: 'Enterprise Tools', count: 2 }
  ];

  const features = [
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored solutions built specifically for your business needs and requirements.'
    },
    {
      icon: Cloud,
      title: 'Cloud-Native Architecture',
      description: 'Scalable, secure, and reliable cloud-based infrastructure for optimal performance.'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control to ensure bug-free, reliable products.'
    },
    {
      icon: ArrowRight,
      title: 'Continuous Updates',
      description: 'Regular updates and improvements to keep your products current and secure.'
    }
  ];

  const featuredProducts = products.filter(product => product.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-blue-600">Products</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Discover our suite of innovative software products designed to accelerate your business growth. From SaaS platforms to mobile frameworks, we provide cutting-edge solutions for modern businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full">
                Explore Products <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-full">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most popular and innovative solutions that are transforming businesses worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => {
              const IconComponent = product.icon;
              return (
                <div key={product.id} className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                      <IconComponent className="text-blue-600" size={32} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.status === 'Available' ? 'bg-green-100 text-green-800' : 
                      product.status === 'Beta' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{product.category}</p>
                  <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center mr-4">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} mr-1`}
                            size={16}
                          />
                        ))}
                      </div>
                      <span className="text-gray-600 text-sm">{product.rating} ({product.reviews} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <div className="space-y-2">
                      {product.features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="text-blue-600 mr-2 flex-shrink-0" size={16} />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Starting from:</h4>
                    <div className="text-2xl font-bold text-blue-600">{product.pricing.starter}</div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                      Learn More
                    </Button>
                    <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                      <Download size={16} />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Product Suite</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions across different categories to meet all your business technology needs.
            </p>
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                className="px-6 py-2 bg-white rounded-full border border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const IconComponent = product.icon;
              return (
                <div key={product.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="text-blue-600" size={24} />
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      product.status === 'Available' ? 'bg-green-100 text-green-800' : 
                      product.status === 'Beta' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-blue-600 text-sm font-medium mb-3">{product.category}</p>
                  <p className="text-gray-600 mb-4 line-clamp-2 text-sm">{product.description}</p>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex items-center mr-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} mr-1`}
                          size={14}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 text-xs">{product.rating} ({product.reviews})</span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-lg font-bold text-blue-600">From {product.pricing.starter}</div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.technologies.slice(0, 3).map((tech, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                      Demo
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Products?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our products are built with the latest technologies and best practices to ensure optimal performance and user experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="text-blue-600" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Flexible Pricing Plans</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your business needs. All plans include our core features with different levels of support and scalability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Starter</h3>
              <div className="text-3xl font-bold text-blue-600 mb-6">$29<span className="text-lg text-gray-500">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Up to 5 Projects</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">10GB Storage</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Email Support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Basic Analytics</span>
                </li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Get Started
              </Button>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-600 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional</h3>
              <div className="text-3xl font-bold text-blue-600 mb-6">$99<span className="text-lg text-gray-500">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Unlimited Projects</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">100GB Storage</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Priority Support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Advanced Analytics</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">API Access</span>
                </li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Get Started
              </Button>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise</h3>
              <div className="text-3xl font-bold text-blue-600 mb-6">Custom</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Everything in Pro</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Unlimited Storage</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">24/7 Phone Support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Custom Integrations</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Dedicated Manager</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Explore our products and see how they can help accelerate your business growth with cutting-edge technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg">
              Try Free Demo <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg">
              Contact Sales Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;