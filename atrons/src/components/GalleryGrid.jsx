import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Sample data - replace with your actual images
const galleryImages = [
  { id: 1, src: '/assets/gallery/medical-campaign.jpg', category: 'service', alt: 'Medical screening campaign' },
  { id: 2, src: '/assets/gallery/book-donation.jpg', category: 'education', alt: 'Book donation event' },
  { id: 3, src: '/assets/gallery/buna-tetu.jpg', category: 'fellowship', alt: 'Buna Tetu coffee gathering' },
  { id: 4, src: '/assets/gallery/cultural-night.jpg', category: 'culture', alt: 'Cultural exchange night' },
  { id: 5, src: '/assets/gallery/tree-planting.jpg', category: 'environment', alt: 'Green Rotaract tree planting' },
  { id: 6, src: '/assets/gallery/team-building.jpg', category: 'team', alt: 'Team building activity' },
];

const GalleryGrid = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['all', 'service', 'education', 'fellowship', 'environment'].map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full capitalize transition ${activeFilter === category 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-800 hover:bg-gray-100'}`}
            >
              {category === 'all' ? 'All Photos' : category}
            </button>
          ))}
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="bg-white p-4">
                <p className="text-sm text-gray-500 capitalize">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryGrid;