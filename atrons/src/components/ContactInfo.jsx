import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const ContactInfo = () => {
  return (
    <div className="bg-white shadow-xl rounded-xl overflow-hidden">
      <div className="bg-blue-600 p-6">
        <h3 className="text-2xl font-bold text-white">Contact Information</h3>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaPhone className="text-blue-600 text-xl" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Phone</h4>
            <p className="text-gray-600">+251915575075</p>
            <p className="text-gray-600">+251 945 565 842</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaEnvelope className="text-blue-600 text-xl" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Email</h4>
            <p className="text-gray-600">info@inernett.com</p>
            <p className="text-gray-600">support@inernett.com</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaMapMarkerAlt className="text-blue-600 text-xl" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Address</h4>
            <p className="text-gray-600">Bole Road, Addis Ababa</p>
            <p className="text-gray-600">Ethiopia</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaClock className="text-blue-600 text-xl" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Working Hours</h4>
            <p className="text-gray-600">Monday - Friday: 8:30 AM - 5:30 PM</p>
            <p className="text-gray-600">Saturday- Sunday: 9:00 AM - 4:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;