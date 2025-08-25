"use client";

import React from "react";
import { ArrowRight, Building, Fuel, Home, MapPin, ShoppingCart, Tractor } from "lucide-react";
import { motion } from "framer-motion";

// Example data
const services = [
  {
    title: "Estate Management",
    description: "Professional estate services with efficiency and transparency.",
    image:  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    icon: <Home size={20} className="text-black" />,
  },
  {
    title: "Land and Property Consultancy",
    description: "Expert consultation for land acquisition and property development",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    icon: <MapPin size={24} className="text-black" />,
  },
    {
         title: "Agriculture Equipment",
      description:
        "Sales of modern farming machinery and agricultural equipment",
      icon: <Tractor size={20} className="text-black"  />,
      image:
        "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    
  },
   
        {
      title: "Building & Construction",
      description: "Comprehensive construction services and project management",
      icon: <Building size={20} className="text-black"/>,
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    
  },
    {
      title: "Oil & Gas",
      description: "Energy sector solutions and petroleum industry services",
      icon: <Fuel size={20} className="text-black"  />,
      image:
        "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
   
  },

  {
      title: "General Merchant",
      description: "Wide range of commercial trading and retail services",
      icon: <ShoppingCart size={20} className="text-black" />,
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
   
  },
];

// Animation Variants
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.2,
      ease: "easeOut",
    },
  }),
};

export default function Services() {
  return (
    <section id="services" className="services-section">
      {/* Section Header */}
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Our Services</h2>
        <div className="section-count">
          <div className="line" />
        </div>
      </motion.div>

      {/* Services Grid */}
      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="service-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index}
          >
            <div className="service-image">
              <img src={service.image} alt={service.title} />

              {/* Gradient shimmer sweep */}
              <motion.div
                className="shimmer-overlay"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            </div>

            <div className="service-content">
              <div className="service-header">
                <div className="service-icon">{service.icon}</div>
                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
              <div className="service-footer">
                <motion.button
                  className="service-button"
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowRight size={18} className="text-black" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
