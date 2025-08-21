import React, { useState } from 'react';

const About = () => {
  const [expandedId, setExpandedId] = useState(null);
  const [activeTab, setActiveTab] = useState('mission');

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // FAQ data
  const faqs = [
    { id: 1, question: 'What is Rotaract Club of Atrons?', answer: 'The Rotaract Club of Atrons is a community-based organization dedicated to serving the local community through various projects and initiatives. We aim to make a positive impact by addressing key issues such as education, healthcare, and environmental sustainability.' },
    { id: 2, question: 'What is Rotaract?', answer: 'Rotaract is a global network of young leaders who are passionate about making a difference in their communities. It is a program of Rotary International, designed to develop leadership skills, promote ethical behavior, and provide opportunities for community service.' },
    { id: 3, question: 'What does a Rotaract Club do?', answer: 'A Rotaract Club organizes and participates in community service projects, professional development workshops, and social events. Members work together to address local and global challenges while building leadership skills and fostering friendships.' },
    { id: 4, question: 'What are the benefits of joining a Rotaract Club?', answer: 'Joining a Rotaract Club offers numerous benefits, including opportunities for personal and professional growth, networking with like-minded individuals, making a positive impact in the community, and developing leadership and teamwork skills.' },
    { id: 5, question: 'Why Join Atrons?', answer: 'The Rotaract Club of Atrons offers a welcoming and inclusive environment where members can collaborate on meaningful projects, gain valuable experience, and make lifelong friendships. We are committed to creating a positive impact in our community and beyond.' },
    { id: 6, question: 'How can I get involved?', answer: 'You can get involved by attending our meetings, participating in our projects, and joining our events. Visit our "Sign Up" page to become a member and start making a difference today!' },
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Member since 2018',
      quote: 'Joining Rotaract Atrons transformed my perspective on community service. The leadership opportunities helped me grow both personally and professionally.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Project Coordinator',
      quote: 'The skills I gained through organizing our literacy program have been invaluable in my career. Plus, I\'ve made friends for life!',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 3,
      name: 'Amina Diallo',
      role: 'President 2020-2021',
      quote: 'Leading this club taught me more about teamwork and community impact than any classroom ever could. The Atrons family is truly special.',
      image: 'https://randomuser.me/api/portraits/women/63.jpg'
    }
  ];

  // Impact stories
  const impactStories = [
    {
      id: 1,
      title: 'Literacy for All',
      description: 'Our annual book drive has distributed over 5,000 books to underserved schools in the region.',
      icon: '📚'
    },
    {
      id: 2,
      title: 'Clean Water Initiative',
      description: 'Funded and installed 15 water filtration systems in rural communities last year.',
      icon: '💧'
    },
    {
      id: 3,
      title: 'Youth Mentorship',
      description: 'Paired 50 at-risk youth with mentors who provide guidance and support.',
      icon: '🌟'
    },
    {
      id: 4,
      title: 'Environmental Cleanups',
      description: 'Organized 12 beach and park cleanups, removing over 2 tons of waste.',
      icon: '🌱'
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Enhanced Hero Section with animated gradient */}
      <section className="relative py-32 bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 text-white overflow-hidden animate-gradient-x">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')]"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-down">
              About <span className="text-yellow-300">Rotaract Club</span> of Atrons
            </h1>
            <p className="text-xl text-blue-100 mb-8 animate-fade-in-up delay-100">
              Empowering young leaders to create positive change through service and collaboration
            </p>
            <div className="flex justify-center animate-fade-in-up delay-200">
              <div className="relative w-full max-w-3xl rounded-lg shadow-2xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&fit=crop" 
                  alt="Rotaract members volunteering" 
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-lg font-semibold bg-black/50 px-4 py-2 rounded-full">
                    Our Members in Action
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scrolling arrow indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Story</h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Founded in 2008, the Rotaract Club of Atrons began with just 12 passionate individuals who wanted to make a difference in their community. Today, we're a thriving organization with over 200 active members working on initiatives that create lasting change.
              </p>
            </div>
            
            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 h-full w-1 bg-blue-200 transform -translate-x-1/2"></div>
              
              {/* Timeline items */}
              <div className="space-y-12">
                {/* Item 1 */}
                <div className="relative flex items-center">
                  <div className="hidden md:flex flex-1 pr-8 text-right">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Humble Beginnings</h3>
                      <p className="text-gray-700">Founded with just 12 members meeting in a local community center</p>
                    </div>
                  </div>
                  <div className="flex justify-center w-12 h-12 mx-auto bg-blue-600 rounded-full z-10 text-white items-center font-bold">
                    2008
                  </div>
                  <div className="flex md:hidden flex-1 pl-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Humble Beginnings</h3>
                      <p className="text-gray-700">Founded with just 12 members meeting in a local community center</p>
                    </div>
                  </div>
                </div>
                
                {/* Item 2 */}
                <div className="relative flex items-center">
                  <div className="flex md:hidden flex-1 pr-8 text-right">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">First Major Project</h3>
                      <p className="text-gray-700">Organized our first community health fair serving 200+ residents</p>
                    </div>
                  </div>
                  <div className="flex justify-center w-12 h-12 mx-auto bg-blue-600 rounded-full z-10 text-white items-center font-bold">
                    2010
                  </div>
                  <div className="hidden md:flex flex-1 pl-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">First Major Project</h3>
                      <p className="text-gray-700">Organized our first community health fair serving 200+ residents</p>
                    </div>
                  </div>
                </div>
                
                {/* Item 3 */}
                <div className="relative flex items-center">
                  <div className="hidden md:flex flex-1 pr-8 text-right">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Expanding Reach</h3>
                      <p className="text-gray-700">Launched our international partnership program</p>
                    </div>
                  </div>
                  <div className="flex justify-center w-12 h-12 mx-auto bg-blue-600 rounded-full z-10 text-white items-center font-bold">
                    2015
                  </div>
                  <div className="flex md:hidden flex-1 pl-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Expanding Reach</h3>
                      <p className="text-gray-700">Launched our international partnership program</p>
                    </div>
                  </div>
                </div>
                
                {/* Item 4 */}
                <div className="relative flex items-center">
                  <div className="flex md:hidden flex-1 pr-8 text-right">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Award-Winning</h3>
                      <p className="text-gray-700">Recognized as District Rotaract Club of the Year</p>
                    </div>
                  </div>
                  <div className="flex justify-center w-12 h-12 mx-auto bg-blue-600 rounded-full z-10 text-white items-center font-bold">
                    2018
                  </div>
                  <div className="hidden md:flex flex-1 pl-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Award-Winning</h3>
                      <p className="text-gray-700">Recognized as District Rotaract Club of the Year</p>
                    </div>
                  </div>
                </div>
                
                {/* Item 5 */}
                <div className="relative flex items-center">
                  <div className="hidden md:flex flex-1 pr-8 text-right">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Today</h3>
                      <p className="text-gray-700">200+ active members running 10+ ongoing community programs</p>
                    </div>
                  </div>
                  <div className="flex justify-center w-12 h-12 mx-auto bg-blue-600 rounded-full z-10 text-white items-center font-bold">
                    Now
                  </div>
                  <div className="flex md:hidden flex-1 pl-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                      <h3 className="text-xl font-bold text-blue-600 mb-2">Today</h3>
                      <p className="text-gray-700">200+ active members running 10+ ongoing community programs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section with tabs */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Core</h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                These fundamental principles guide everything we do at Rotaract Atrons
              </p>
            </div>
            
            {/* Tab navigation */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex rounded-lg bg-white shadow-md overflow-hidden">
                <button
                  onClick={() => setActiveTab('mission')}
                  className={`px-6 py-3 font-medium ${activeTab === 'mission' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  Mission
                </button>
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`px-6 py-3 font-medium ${activeTab === 'vision' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  Vision
                </button>
                <button
                  onClick={() => setActiveTab('values')}
                  className={`px-6 py-3 font-medium ${activeTab === 'values' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  Values
                </button>
              </div>
            </div>
            
            {/* Tab content */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              <div className="p-8 md:p-12">
                {activeTab === 'mission' && (
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/3 flex justify-center">
                      <div className="w-48 h-48 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-full md:w-2/3">
                      <h3 className="text-2xl font-bold text-blue-600 mb-4">Our Mission</h3>
                      <p className="text-gray-700 text-lg mb-6">
                        To empower young leaders to take action and create sustainable solutions for their communities through service, innovation, and collaboration.
                      </p>
                      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                        <p className="text-blue-700 italic">
                          "We don't just volunteer - we develop leaders who create lasting change."
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'vision' && (
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/3 flex justify-center">
                      <div className="w-48 h-48 bg-yellow-100 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-full md:w-2/3">
                      <h3 className="text-2xl font-bold text-yellow-600 mb-4">Our Vision</h3>
                      <p className="text-gray-700 text-lg mb-6">
                        A world where young people lead the change, making a meaningful impact in society while growing into responsible, compassionate leaders.
                      </p>
                      <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                        <p className="text-yellow-700 italic">
                          "We see a future where every young person has the opportunity and skills to improve their community."
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'values' && (
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/3 flex justify-center">
                      <div className="w-48 h-48 bg-green-100 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15l8-8m0 0l-8-8m8 8H4" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-full md:w-2/3">
                      <h3 className="text-2xl font-bold text-green-600 mb-4">Our Values</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500 shadow-sm">
                          <h4 className="font-bold text-blue-600 mb-2">Leadership</h4>
                          <p className="text-gray-700">Inspiring positive change through example and mentorship</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border-l-4 border-green-500 shadow-sm">
                          <h4 className="font-bold text-green-600 mb-2">Service</h4>
                          <p className="text-gray-700">Making lasting differences in our communities</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border-l-4 border-purple-500 shadow-sm">
                          <h4 className="font-bold text-purple-600 mb-2">Integrity</h4>
                          <p className="text-gray-700">Upholding the highest ethical standards</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-sm">
                          <h4 className="font-bold text-red-600 mb-2">Inclusivity</h4>
                          <p className="text-gray-700">Embracing diversity in all its forms</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section with animated counters */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Impact in Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
                <div className="text-3xl md:text-4xl font-bold mb-2" data-count="15">0+</div>
                <div className="text-blue-100">Years Serving</div>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
                <div className="text-3xl md:text-4xl font-bold mb-2" data-count="200">0+</div>
                <div className="text-blue-100">Members</div>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
                <div className="text-3xl md:text-4xl font-bold mb-2" data-count="50">0+</div>
                <div className="text-blue-100">Projects</div>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition duration-300">
                <div className="text-3xl md:text-4xl font-bold mb-2" data-count="10000">0+</div>
                <div className="text-blue-100">Lives Touched</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Making a Difference</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              Here are just a few of the ways we're creating positive change in our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStories.map((story) => (
              <div key={story.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
                <div className="text-4xl mb-4">{story.icon}</div>
                <h3 className="text-xl font-bold text-blue-600 mb-3">{story.title}</h3>
                <p className="text-gray-700">{story.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Photo Gallery Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Community</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              A diverse group of passionate individuals united by the desire to make a difference
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1,2,3,4,5,6,7,8].map((item) => (
              <div key={item} className="relative group overflow-hidden rounded-lg shadow-md aspect-square">
                <img 
                  src={`https://source.unsplash.com/random/500x500/?volunteer,${item}`}
                  alt={`Team member ${item}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-white">
                    <h4 className="font-bold">Team Member</h4>
                    <p className="text-sm text-white/80">Role/Position</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition duration-300 shadow-lg hover:shadow-xl">
              Meet Our Team
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">What Our Members Say</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              Hear from those who've experienced Rotaract Atrons firsthand
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-blue-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                <div className="mt-4 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced FAQ Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Frequently Asked Questions</h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-gray-600 text-lg">
                Can't find what you're looking for? <a href="/contact" className="text-blue-600 hover:underline">Contact us</a> directly.
              </p>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div 
                  key={faq.id} 
                  className={`bg-white p-6 rounded-xl shadow-md transition-all duration-300 ${expandedId === faq.id ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <div 
                    className="flex justify-between items-center cursor-pointer group"
                    onClick={() => toggleExpand(faq.id)}
                  >
                    <h4 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">{faq.question}</h4>
                    <span className={`text-blue-500 text-2xl transition-transform duration-300 ${expandedId === faq.id ? 'rotate-180' : ''}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </div>
                  {expandedId === faq.id && (
                    <div className="mt-4 text-gray-700 animate-fade-in pl-2 border-l-4 border-blue-200">
                      {faq.answer}
                      {faq.id === 6 && (
                        <div className="mt-4">
                          <a href="/signup" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300">
                            Sign Up Now
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')]"></div>
        </div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500 rounded-full opacity-20"></div>
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400 rounded-full opacity-20"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our community of changemakers and start your journey of service and leadership today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="/signup" 
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center justify-center"
              >
                Join Now
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a 
                href="/contact" 
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center justify-center"
              >
                Contact Us
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;