import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Calendar, User, ArrowRight, Search, Filter, Tag } from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Posts', count: 12 },
    { id: 'development', name: 'Development', count: 5 },
    { id: 'design', name: 'Design', count: 3 },
    { id: 'business', name: 'Business', count: 2 },
    { id: 'technology', name: 'Technology', count: 2 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Web Development Trends for 2025',
      excerpt: 'Discover the latest web development trends that will shape the industry in 2025, from AI integration to advanced frameworks.',
      content: 'The web development landscape continues to evolve rapidly...',
      author: 'Alex Rodriguez',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-15',
      readTime: '8 min read',
      category: 'development',
      tags: ['Web Development', 'Trends', 'Technology'],
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'The Future of Mobile App Development: Cross-Platform Solutions',
      excerpt: 'Explore how cross-platform development is revolutionizing mobile app creation and reducing development costs.',
      content: 'Cross-platform mobile development has gained significant traction...',
      author: 'Sarah Chen',
      authorImage: 'https://images.unsplash.com/photo-1494790108755-2616b332c1b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-12',
      readTime: '6 min read',
      category: 'development',
      tags: ['Mobile Development', 'Cross-Platform', 'Flutter'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true
    },
    {
      id: 3,
      title: 'UI/UX Design Principles That Drive Conversions',
      excerpt: 'Learn the fundamental design principles that can significantly improve your website\'s conversion rates.',
      content: 'Effective UI/UX design is crucial for business success...',
      author: 'Michael Johnson',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-10',
      readTime: '5 min read',
      category: 'design',
      tags: ['UI/UX', 'Design', 'Conversion'],
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    },
    {
      id: 4,
      title: 'How AI is Transforming Software Development',
      excerpt: 'Discover how artificial intelligence is changing the way we develop software and what it means for developers.',
      content: 'Artificial intelligence is revolutionizing software development...',
      author: 'Emily Davis',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-08',
      readTime: '7 min read',
      category: 'technology',
      tags: ['AI', 'Machine Learning', 'Development'],
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true
    },
    {
      id: 5,
      title: 'Building Scalable SaaS Applications: Best Practices',
      excerpt: 'Essential strategies and best practices for building SaaS applications that can scale with your business growth.',
      content: 'Building a scalable SaaS application requires careful planning...',
      author: 'David Park',
      authorImage: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-05',
      readTime: '10 min read',
      category: 'development',
      tags: ['SaaS', 'Scalability', 'Architecture'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    },
    {
      id: 6,
      title: 'The ROI of Custom Software Development',
      excerpt: 'Understanding the return on investment when choosing custom software development over off-the-shelf solutions.',
      content: 'Custom software development can provide significant ROI...',
      author: 'Lisa Thompson',
      authorImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-03',
      readTime: '6 min read',
      category: 'business',
      tags: ['Business', 'ROI', 'Custom Development'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    },
    {
      id: 7,
      title: 'Modern CSS Techniques for Better Web Design',
      excerpt: 'Explore advanced CSS techniques that can help you create more engaging and responsive web designs.',
      content: 'Modern CSS offers powerful tools for web designers...',
      author: 'Jennifer Walsh',
      authorImage: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2025-01-01',
      readTime: '4 min read',
      category: 'design',
      tags: ['CSS', 'Web Design', 'Frontend'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    },
    {
      id: 8,
      title: 'Cloud Migration Strategies for Small Businesses',
      excerpt: 'A comprehensive guide to migrating your business applications to the cloud efficiently and cost-effectively.',
      content: 'Cloud migration is essential for modern businesses...',
      author: 'Robert Kim',
      authorImage: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
      date: '2024-12-28',
      readTime: '9 min read',
      category: 'technology',
      tags: ['Cloud', 'Migration', 'Business'],
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Nexiby <span className="text-blue-600">Blog</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Stay updated with the latest insights, trends, and best practices in web development, mobile apps, and digital transformation. Our expert team shares knowledge to help you succeed.
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Articles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most popular and insightful articles handpicked by our editorial team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            {/* Main Featured Post */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={featuredPosts[0]?.image} 
                    alt={featuredPosts[0]?.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <Calendar className="mr-2" size={16} />
                    <span className="mr-4">{new Date(featuredPosts[0]?.date).toLocaleDateString()}</span>
                    <span>{featuredPosts[0]?.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{featuredPosts[0]?.title}</h3>
                  <p className="text-gray-600 mb-6">{featuredPosts[0]?.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src={featuredPosts[0]?.authorImage} 
                        alt={featuredPosts[0]?.author}
                        className="w-10 h-10 rounded-full object-cover mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{featuredPosts[0]?.author}</p>
                      </div>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Read More <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Secondary Featured Posts */}
            <div className="space-y-6">
              {featuredPosts.slice(1, 3).map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex gap-4">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <Calendar className="mr-1" size={12} />
                        <span className="mr-3">{new Date(post.date).toLocaleDateString()}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 text-sm font-medium">{post.author}</span>
                        <Button size="sm" variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">
                          Read
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">All Articles</h2>
            <div className="flex items-center space-x-4">
              <Filter className="text-gray-400" size={20} />
              <span className="text-gray-600">Filter by category:</span>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white bg-opacity-90 text-gray-800 px-3 py-1 rounded-full text-xs font-medium capitalize">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="mr-2" size={14} />
                    <span className="mr-4">{new Date(post.date).toLocaleDateString()}</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        <Tag className="inline mr-1" size={10} />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src={post.authorImage} 
                        alt={post.author}
                        className="w-8 h-8 rounded-full object-cover mr-2"
                      />
                      <span className="text-gray-700 text-sm font-medium">{post.author}</span>
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      Read More
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl mb-8 opacity-90">
              Subscribe to our newsletter to get the latest articles, insights, and updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full text-gray-900 focus:ring-2 focus:ring-blue-300 focus:outline-none"
              />
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full">
                Subscribe
              </Button>
            </div>
            <p className="text-sm opacity-70 mt-4">No spam, unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Popular Topics</h3>
            <p className="text-gray-600">Explore articles by popular tags and topics</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {['Web Development', 'Mobile Apps', 'UI/UX Design', 'SaaS', 'React', 'Node.js', 'Flutter', 'WordPress', 'Shopify', 'AI', 'Cloud', 'Business'].map((tag, index) => (
              <button
                key={index}
                className="bg-gray-100 hover:bg-blue-100 hover:text-blue-600 text-gray-700 px-4 py-2 rounded-full transition-colors"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;