import React from 'react';
import rediet from '../assets/Redu.jpeg'
import Lula from '../assets/Lula.jpg'
import Bety from '../assets/Bety.jpeg'
import Hanna from '../assets/hanna.jpg'
import Dave from '../assets/Dave.jpeg'
import Keroje from '../assets/Keroje.jpeg'
import Kisanet from '../assets/Kisanet.JPG'
import Nahomi from '../assets/Nahomi.jpeg'
import Jordan from '../assets/Jordan.jpg'
import Sosi from '../assets/Sosi.jpeg'
import T from '../assets/T.jpeg'
import Mahlet from '../assets/MahletA.jpeg'
import Nahom from '../assets/Nahom.jpeg'
import Abeni from '../assets/Abeni.jpeg'
import Yodit from '../assets/Yodit.jpeg'
import Frekal from '../assets/Frekal.jpeg'
import Hermela from '../assets/Hermela.jpeg'
import Matios from '../assets/Matios.jpeg'
import Sophi from '../assets/Sophi.jpeg'
import Brook from '../assets/Brook.jpeg'
const Team = () => {
  // Enhanced team member data with real photos and consistent sizing
  const teamMembers = [
    { 
      id: 1,
      name: 'Rediet Gizachew', 
      role: 'President', 
      photo: rediet,
      category: 'executive',
      bio: 'Leading with vision and dedication to create positive change in our community.',
      linkedin: '#',
      twitter: '#',
      email: 'rediet@example.com'
    },
    { 
      id: 2,
      name: 'Nahom G/Kristos', 
      role: 'Vice President', 
      photo: Nahom,
      category: 'executive',
      bio: 'Supporting our president and overseeing strategic initiatives with passion and commitment.',
      linkedin: '#',
      twitter: '#',
      email: 'nahom@example.com'
    },
    { 
      id: 3,
      name: 'Sophonias Dawit', 
      role: 'Immediate Past President', 
      photo: Sophi,
      category: 'executive',
      bio: 'Providing guidance from years of leadership experience to ensure continuity and growth.',
      linkedin: '#',
      twitter: '#',
      email: 'sophonias@example.com'
    },
    { 
      id: 4,
      name: 'Sosenna Mogesse', 
      role: 'Secretary', 
      photo: Sosi,
      category: 'executive',
      bio: 'Maintaining accurate records and ensuring effective communication within our organization.',
      linkedin: '#',
      twitter: '#',
      email: 'sosenna@example.com'
    },
    { 
      id: 5,
      name: 'Tsirha Tsegaye', 
      role: 'Treasurer', 
      photo: T,
      category: 'executive',
      bio: 'Managing our financial resources with precision to maximize our community impact.',
      linkedin: '#',
      twitter: '#',
      email: 'tsirha@example.com'
    },
    { 
      id: 6,
      name: 'Kisanet Mengesha', 
      role: 'Project Officer', 
      photo: Kisanet,
      category: 'directors',
      bio: 'Coordinating our service initiatives to ensure they deliver meaningful results.',
      linkedin: '#',
      twitter: '#',
      email: 'kisanet@example.com'
    },
    { 
      id: 7,
      name: 'Betelehem Kassegn', 
      role: 'Community Service Director', 
      photo: Bety,
      category: 'directors',
      bio: 'Developing and implementing local service projects that address community needs.',
      linkedin: '#',
      twitter: '#',
      email: 'betelehem@example.com'
    },
    { 
      id: 8,
      name: 'Luladay Yemane', 
      role: 'Professional Development Director', 
      photo: Lula,
      category: 'directors',
      bio: 'Creating opportunities for members to grow professionally and personally.',
      linkedin: '#',
      twitter: '#',
      email: 'luladay@example.com'
    },
    { 
      id: 9,
      name: 'Hanna Endreas', 
      role: 'MERD Director', 
      photo: Hanna,
      category: 'directors',
      bio: 'Overseeing monitoring, evaluation, and reporting to measure our impact.',
      linkedin: '#',
      twitter: '#',
      email: 'hanna@example.com'
    },
    { 
      id: 10,
      name: 'Matiwos Getachew', 
      role: 'Club Service Director', 
      photo: Matios,
      category: 'directors',
      bio: 'Enhancing member experience through engaging activities and events.',
      linkedin: '#',
      twitter: '#',
      email: 'matiwos@example.com'
    },
    { 
      id: 11,
      name: 'Hermela Getachew', 
      role: 'Fundraising Director', 
      photo: Hermela,
      category: 'directors',
      bio: 'Developing creative strategies to secure resources for our projects.',
      linkedin: '#',
      twitter: '#',
      email: 'hermela@example.com'
    },
    { 
      id: 12,
      name: 'Bruck Tesfaye', 
      role: 'Public Relations Director', 
      photo: Brook,
      category: 'directors',
      bio: 'Sharing our story with the community and building our public presence.',
      linkedin: '#',
      twitter: '#',
      email: 'bruck@example.com'
    },
    { 
      id: 13,
      name: 'Nahomi Kassahun', 
      role: 'Interact Director', 
      photo: Nahomi,
      category: 'directors',
      bio: 'Mentoring younger members and building the next generation of leaders.',
      linkedin: '#',
      twitter: '#',
      email: 'nahomi@example.com'
    },
    { 
      id: 14,
      name: 'Yordanos Berhane', 
      role: 'International Service Director', 
      photo: Jordan,
      category: 'directors',
      bio: 'Coordinating global initiatives and fostering international relationships.',
      linkedin: '#',
      twitter: '#',
      email: 'yordanos@example.com'
    },
    { 
      id: 15,
      name: 'Dawit Girma', 
      role: 'Sergeant at Arms', 
      photo: Dave,
      category: 'coordinators',
      bio: 'Maintaining order and protocol during meetings and events.',
      linkedin: '#',
      twitter: '#',
      email: 'dawit@example.com'
    },
    { 
      id: 16,
      name: 'Yodit Gebretsadik', 
      role: 'GRC Director', 
      photo: Yodit,
      category: 'coordinators',
      bio: 'Leading governance and regulatory compliance initiatives.',
      linkedin: '#',
      twitter: '#',
      email: 'yodit@example.com'
    },
    { 
      id: 17,
      name: 'Keroje Mulugeta', 
      role: 'TRF Director', 
      photo: Keroje,
      category: 'coordinators',
      bio: 'Managing our relationship with The Rotary Foundation.',
      linkedin: '#',
      twitter: '#',
      email: 'keroje@example.com'
    },
    { 
      id: 18,
      name: 'Abenezer Wondwossen', 
      role: 'Club Coordinator', 
      photo: Abeni,
      category: 'coordinators',
      bio: 'Ensuring smooth operations and member engagement across all activities.',
      linkedin: '#',
      twitter: '#',
      email: 'abenezer@example.com'
    },
    { 
      id: 19,
      name: 'Frekal Kumlachew', 
      role: 'Club Communications Coordinator', 
      photo: Frekal,
      category: 'coordinators',
      bio: 'Facilitating effective internal communications among all members.',
      linkedin: '#',
      twitter: '#',
      email: 'frekal@example.com'
    },
    { 
      id: 20,
      name: 'Mahlet Assbu', 
      role: 'Rotary Communications', 
      photo: Mahlet,
      category: 'coordinators',
      bio: 'Liaising with Rotary International and other Rotaract clubs worldwide.',
      linkedin: '#',
      twitter: '#',
      email: 'mahlet@example.com'
    },
  ];

  return (
    <section id="team" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-4">Meet Our Leadership Team</h2>
          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-700 max-w-2xl mx-auto text-base sm:text-lg">
            Dedicated individuals working together to create positive change through service, 
            leadership, and friendship.
          </p>
        </div>
        
        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className="group relative bg-white rounded-lg md:rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Photo with overlay on hover */}
              <div className="relative h-60 sm:h-64 md:h-72 overflow-hidden">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Social links on hover */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <a href={member.linkedin} className="bg-white p-1.5 sm:p-2 rounded-full text-blue-600 hover:bg-blue-100 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                    </svg>
                  </a>
                  <a href={member.twitter} className="bg-white p-1.5 sm:p-2 rounded-full text-blue-400 hover:bg-blue-100 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </a>
                  <a href={`mailto:${member.email}`} className="bg-white p-1.5 sm:p-2 rounded-full text-red-500 hover:bg-blue-100 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>
              
              {/* Member Info */}
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex justify-between items-start mb-1 sm:mb-2">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 truncate">{member.name}</h3>
                  <span className={`inline-block px-2 py-0.5 sm:py-1 text-xs rounded-full ${
                    member.category === 'executive' ? 'bg-blue-100 text-blue-800' :
                    member.category === 'directors' ? 'bg-green-100 text-green-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {member.category === 'executive' ? 'Board' : 
                     member.category === 'directors' ? 'Director' : 'Coordinator'}
                  </span>
                </div>
                <p className="text-blue-600 font-medium text-sm sm:text-base mb-2 sm:mb-3 truncate">{member.role}</p>
                <p className="text-gray-600 text-xs sm:text-sm line-clamp-2">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;