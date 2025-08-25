"use client";

import { useState, useMemo, useEffect } from "react";
import Image from 'next/image';
import { Filter as FilterIcon, ArrowRight } from "lucide-react";

// ========== Types ==========
type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  client: string;
  year: number;
  value: string;
  status: string;
  link?: string;
};

type Category = {
  id: string;
  label: string;
};

// ========== Categories ==========
const categories: Category[] = [
  { id: "all", label: "All" },
  { id: "estate", label: "Estate Management" },
  { id: "lands", label: "Lands & Properties" },
  { id: "agriculture", label: "Agriculture Equipment" },
  { id: "construction", label: "Building & Construction" },
  { id: "oilgas", label: "Oil & Gas" },
  { id: "merchant", label: "General Merchant" },
];

// ========== Projects ==========
const projects: Project[] = [
  {
    id: "1",
    title: "Luxury Residential Estate",
    description: "High-value luxury estate with modern smart-home systems.",
    image: "/estate.avif",
    category: "estate",
    client: "Alpha Properties",
    year: 2023,
    value: "₦2.5B",
    status: "Completed",
    link: "#",
  },
  {
    id: "2",
    title: "Commercial Land Acquisition",
    description: "Strategic land acquisition for urban expansion.",
    image: "/lands.avif",
    category: "lands",
    client: "Greenfield Holdings",
    year: 2022,
    value: "₦1.8B",
    status: "Completed",
    link: "#",
  },
  {
    id: "3",
    title: "Agricultural Mechanization",
    description: "Modern farming systems with advanced equipment supply.",
    image: "/agriculture.avif",
    category: "agriculture",
    client: "AgroTech Ltd",
    year: 2022,
    value: "₦450M",
    status: "Ongoing",
    link: "#",
  },
  {
    id: "4",
    title: "Corporate Headquarters",
    description: "State-of-the-art corporate building project.",
    image: "/construction.avif",
    category: "construction",
    client: "Skyline Group",
    year: 2023,
    value: "₦3.2B",
    status: "Ongoing",
    link: "#",
  },
  {
    id: "5",
    title: "Refinery Infrastructure",
    description: "Oil refinery facilities and pipeline infrastructure.",
    image: "/oilgas.avif",
    category: "oilgas",
    client: "PetroFlow",
    year: 2021,
    value: "₦5.8B",
    status: "Completed",
    link: "#",
  },
  {
    id: "6",
    title: "Supply Chain Network",
    description: "Import/export and large-scale logistics solutions.",
    image: "/merchant.avif",
    category: "merchant",
    client: "Global Trade Ltd",
    year: 2024,
    value: "₦850M",
    status: "Ongoing",
    link: "#",
  },
];

// ========== Component ==========
export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Intersection Observer for animations
  useEffect(() => {
    const cards = document.querySelectorAll(".portfolio-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filteredProjects]);

  return (
    <section id="portfolio" className="portfolio-section">
      {/* Header */}
      <div className="portfolio-header">
        <h2 className="portfolio-title">Our Portfolio</h2>
        <p className="portfolio-subtitle">
          Explore our diverse projects across real estate, lands, agriculture,
          oil & gas, construction, and global trade — delivered with precision
          and excellence.
        </p>
      </div>

      {/* Filter */}
      <div className="filter-section">
        <div className="filter-bar">
          <FilterIcon className="filter-icon" />
          <span className="filter-label">Smart Filtering:</span>
          <span className="filter-total">{filteredProjects.length} projects</span>
        </div>
        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${
                activeCategory === cat.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="portfolio-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="portfolio-card">
            {/* Image with overlay */}
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="card-image"
              />
<div className="overlay">
  <div className="overlay-content project-details">
    <p>
      <span className="label">Client:</span>
      <span className="value">{project.client}</span>
    </p>
    <p>
      <span className="label">Year:</span>
      <span className="value">{project.year}</span>
    </p>
    <p>
      <span className="label">Value:</span>
      <span className="value">{project.value}</span>
    </p>
    <p>
      <span className="label">Status:</span>
      <span
        className={`status-badge ${
          project.status === "Completed" ? "completed" : "ongoing"
        }`}
      >
        {project.status}
      </span>
    </p>
  </div>
</div>

            </div>

            {/* Content */}
            <div className="card-content">
              <div className="card-text-container">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
              </div>
              {project.link && (
                <a href={project.link} className="card-link">
                  View Project <ArrowRight size={16} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="portfolio-stats">
        <div className="stat-item">
          <h3 className="text-accent-gold">50+</h3>
          <p className="group-hover-gold">Projects Completed</p>
        </div>
        <div className="stat-item">
          <h3 className="text-accent-emerald">₦15B+</h3>
          <p className="group-hover-emerald">Project Value</p>
        </div>
        <div className="stat-item">
          <h3 className="text-accent-diamond">100%</h3>
          <p className="group-hover-diamond">Client Satisfaction</p>
        </div>
      </div>
    </section>
  );
}


 
               
               
               
               

               
               