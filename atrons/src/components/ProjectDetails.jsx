import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaCalendarAlt, FaChartLine, FaHandsHelping, FaImages, FaShareAlt } from 'react-icons/fa';
import Medical from '../assets/Medical.jpeg';
import Medical1 from '../assets/Medical1.jpeg';
import Medical2 from '../assets/Medical2.jpeg';
import Medical3 from '../assets/Medical3.jpeg';
import Medical4 from '../assets/Medical4.jpeg';
import Medical5 from '../assets/Medical5.jpeg';
import Medical6 from '../assets/Medical6.jpeg';
import Bunna1 from '../assets/Buna1.jpeg';
import Bunna2 from '../assets/Buna2.jpeg';
import Bunna3 from '../assets/Buna3.jpeg';
import Bunna4 from '../assets/Buna4.jpeg';
import Bunna5 from '../assets/Buna5.jpeg';
import Bunna6 from '../assets/Buna6.jpeg';
import Grc1 from '../assets/Grc1.jpeg';
import Grc2 from '../assets/Grc2.jpeg';
import Grc3 from '../assets/Grc3.jpeg';
import Grc4 from '../assets/Grc4.jpeg';
import Grc5 from '../assets/Grc5.jpeg';
import Grc6 from '../assets/Grc6.jpeg';
import Addis1 from '../assets/Addis1.jpeg';
import Addis2 from '../assets/Addis2.jpeg';
import Addis3 from '../assets/Addis3.jpeg';
import Addis4 from '../assets/Addis4.jpeg';
import Addis5 from '../assets/Addis5.jpeg';
import Addis6 from '../assets/Addis6.jpeg';
import Ac1 from '../assets/Ac1.jpeg';
import Ac2 from '../assets/Ac2.jpeg';
import Ac3 from '../assets/Ac3.jpeg';
import Ac4 from '../assets/Ac4.jpeg';
import Ac5 from '../assets/Ac5.jpeg';
import Ac6 from '../assets/Ac6.jpeg';

import Disablity from '../assets/A3.jpeg';
import AddisHoliday from '../assets/Addis.jpeg';

import Bunna from '../assets/Bunna.jpeg';
import Grc from '../assets/Grc.jpeg';

const projectsData = [
    {
      id: 1,
      title: "Medical Screening Program",
      description: "Providing free medical checkups and treatments for vulnerable communities, focusing on early disease detection and prevention.",
      longDescription: "Our medical screening program is a cornerstone of our community health initiatives, operating weekly in underserved neighborhoods across Addis Ababa. Each session provides comprehensive health evaluations including blood pressure monitoring, diabetes screening, BMI calculations, vision tests, and basic consultations with licensed healthcare professionals. We've partnered with local medical schools to involve interns, creating a dual benefit of service provision and practical training. The program has identified hundreds of cases of hypertension, diabetes, and other chronic conditions in their early stages when treatment is most effective. Beyond screenings, we provide follow-up care coordination, medication assistance for those who qualify, and health education workshops on nutrition, hygiene, and disease prevention. Our mobile units reach areas without easy access to clinics, and we maintain detailed records to track community health trends over time. The program has been particularly impactful for elderly residents and single mothers who often prioritize their families' health over their own.",
      image: Medical,
      category: "health",
      stats: "500+ beneficiaries served",
      impact: "Detected early signs of chronic diseases in 30% of participants",
      duration: "Ongoing since 2018",
      partners: ["Ministry of Health", "Local Hospitals"],
      gallery: [Medical1, Medical2, Medical3, Medical4, Medical5, Medical6]
    },
    {
      id: 2,
      title: "Buna Tetu Fellowship",
      description: "Our legendary coffee gatherings where members network over traditional Ethiopian coffee ceremonies.",
      longDescription: "The Buna Tetu fellowship represents the heart of our organization's community-building efforts. More than just a coffee ceremony, these gatherings preserve Ethiopian traditions while fostering meaningful connections. Each monthly session begins with the roasting of fresh coffee beans, filling the air with aromatic smoke as participants gather around. The ceremony includes three rounds of coffee (abol, tona, and baraka), each accompanied by traditional snacks and deepening conversation. We invite guest speakers from various professions to share insights while maintaining the informal atmosphere. Many collaborative projects have originated from these discussions, including our literacy program and neighborhood cleanups. The fellowship also serves as an orientation for new members, introducing them to Rotaract values through cultural immersion. During holidays, we organize special ceremonies at orphanages and senior centers to share this cherished tradition with those who might otherwise spend these times alone. The fellowship has become so popular that we now maintain a waiting list and are considering adding additional monthly sessions.",
      image: Bunna,
      category: "fellowship",
      stats: "50+ coffee sessions held",
      impact: "Strengthened community bonds among members",
      duration: "Monthly since 2010",
      partners: ["Local coffee farmers"],
      gallery: [Bunna1, Bunna2, Bunna3, Bunna4, Bunna5, Bunna6]
    },
    {
      id: 3,
      title: "Disability Support Program",
      description: "Comprehensive assistance for disability centers through resources, volunteer support, and community education.",
      longDescription: "Our disability support initiative serves individuals with diverse needs including physical, intellectual, and developmental disabilities. Each quarter, we provide three partner centers with customized assistance including mobility devices, sensory equipment, and facility accessibility upgrades. Our 50+ trained volunteers deliver direct support through therapeutic recreation programs, educational assistance, and daily living skills training. The program has significantly impacted public perceptions through awareness campaigns reaching schools, businesses, and government offices. We host monthly skills workshops for participants and training sessions for caregivers, while our job placement initiative has secured employment for 25+ individuals with disabilities at inclusive workplaces. The annual Abilities Expo showcases participants' talents while educating the public about disability inclusion.",
      image: Disablity,
      category: "humanitarian",
      stats: "3 centers supported | 50+ trained volunteers",
      impact: "Enhanced services for 300+ individuals annually",
      duration: "Quarterly since 2015",
      partners: ["Ethiopian Center for Disability and Development", "National Association of Persons with Disabilities"],
      gallery: [Ac1, Ac2, Ac3, Ac4, Ac5, Ac6]
    },
    {
      id: 4,
      title: "Holiday Feeding Program",
      description: "Organizing community meals during holidays to ensure underprivileged families can celebrate with dignity.",
      longDescription: "Our holiday feeding program transforms major celebrations like Easter, Christmas, and Timkat into moments of joy for families struggling with food insecurity. Each event serves 300-500 nutritious meals in a festive atmosphere with live music, traditional dancing, and children's activities. We prioritize locations where poverty rates are highest, often setting up in school courtyards or community centers. The meals feature holiday specialties like doro wat and injera, prepared by volunteer chefs using ingredients sourced from local farmers. Children receive small gifts (school supplies in September, toys in December) and participate in craft activities. The program has grown from serving 50 meals at our first event to now requiring months of planning and coordination with local leaders to identify those most in need. A special 'Elderly Banquet' component delivers meals to homebound seniors with volunteers staying to share the holiday with them. Post-event, we connect attendees with our other services like job training and medical screenings. The program's success has inspired similar initiatives by other organizations across the region.",
      image: AddisHoliday,
      category: "humanitarian",
      stats: "5 annual events",
      impact: "Served meals to 1,200+ families",
      duration: "Annual since 2012",
      partners: ["City Administration", "Local Businesses"],
      gallery: [Addis1, Addis2, Addis3, Addis4, Addis5, Addis6]
    },
    {
      id: 5,
      title: "Green Rotaract Initiative",
      description: "Combating climate change through tree planting, waste management, and eco-education.",
      longDescription: "The Green Rotaract Initiative represents our comprehensive environmental stewardship program that addresses multiple ecological challenges. Our monthly neighborhood cleanups have removed over 5 tons of waste from streets, rivers, and public spaces, with proper sorting for recycling when possible. The tree planting campaign focuses on native species selected for drought resistance and ecosystem benefits, with each sapling monitored for two years to ensure survival. We've established four 'green zones' - urban parks maintained by volunteers that serve as community gathering spaces and wildlife habitats. Our school education program has reached 2,000+ students with interactive workshops on topics like composting, water conservation, and renewable energy. A recent innovation is our 'Upcycling Marketplace' where artisans transform waste materials into sellable goods, creating both environmental and economic benefits. The initiative also advocates for policy changes, successfully lobbying for plastic bag restrictions in our district. During extreme weather events, we organize rapid response teams to clean flood debris and distribute emergency supplies. The program's holistic approach has been recognized with several environmental awards and serves as a model for other Rotaract clubs across Africa.",
      image: Grc,
      category: "environment",
      stats: "12+ cleanups | 500+ trees planted",
      impact: "Improved green spaces in 4 neighborhoods",
      duration: "Monthly since 2019",
      partners: ["District 9212", "Environmental Protection Authority"],
      gallery: [Grc1, Grc2, Grc3, Grc4, Grc5, Grc6]
    }
  ];

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const project = projectsData.find(p => p.id === parseInt(projectId));

  if (!project) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white"
      >
        <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Project Not Found</h1>
          <p className="text-gray-600 mb-6">The project you're looking for doesn't exist or may have been moved.</p>
          <button 
            onClick={() => navigate('/projects')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center mx-auto"
          >
            <FaArrowLeft className="mr-2" />
            Back to Projects
          </button>
        </div>
      </motion.div>
    );
  }

  const shareProject = () => {
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: project.description,
        url: window.location.href,
      }).catch(err => console.log('Error sharing:', err));
    } else {
      // Fallback for browsers that don't support Web Share API
      alert('Share this project: ' + window.location.href);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button 
          onClick={() => navigate('/projects')}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors group"
        >
          <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </button>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-xl shadow-lg"
        >
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
              {project.category.toUpperCase()}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>
            <div className="h-1 bg-gradient-to-r from-yellow-300 to-yellow-500 w-20 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-700 max-w-3xl mx-auto text-lg">
              {project.description}
            </p>
          </div>

          {/* Main Image */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="mb-12 rounded-xl overflow-hidden shadow-lg"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-auto max-h-96 object-cover"
            />
          </motion.div>

          {/* Stats and Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-100"
            >
              <div className="flex items-center mb-3">
                <FaChartLine className="text-blue-600 mr-3 text-xl" />
                <h3 className="text-lg font-semibold text-blue-800">Impact</h3>
              </div>
              <p className="text-gray-700">{project.impact}</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-100"
            >
              <div className="flex items-center mb-3">
                <FaCalendarAlt className="text-green-600 mr-3 text-xl" />
                <h3 className="text-lg font-semibold text-green-800">Duration</h3>
              </div>
              <p className="text-gray-700">{project.duration}</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-100"
            >
              <div className="flex items-center mb-3">
                <FaHandsHelping className="text-purple-600 mr-3 text-xl" />
                <h3 className="text-lg font-semibold text-purple-800">Key Stats</h3>
              </div>
              <p className="text-gray-700">{project.stats}</p>
            </motion.div>
          </div>

          {/* Action Buttons */}
         
          {/* Detailed Description */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">About This Project</h2>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              {project.longDescription}
            </p>
            
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Project Partners</h3>
              <div className="flex flex-wrap gap-3">
                {project.partners.map((partner, index) => (
                  <motion.span 
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white px-4 py-2 rounded-full shadow-sm text-sm border border-gray-200"
                  >
                    {partner}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Gallery */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Project Gallery</h2>
              <div className="flex items-center text-gray-500">
                <FaImages className="mr-2" />
                <span>{project.gallery.length} photos</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((img, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedImage(img)}
                  className="rounded-lg overflow-hidden shadow-md cursor-pointer"
                >
                  <img 
                    src={img} 
                    alt={`${project.title} - ${index + 1}`} 
                    className="w-full h-64 object-cover transition-transform"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        
        </motion.div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Enlarged view" 
                className="w-full h-auto max-h-screen object-contain"
              />
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectDetails;