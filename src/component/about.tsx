"use client"; // Use client-side rendering

import React, { useEffect } from "react";
import { 
  FaArrowRight, 
  FaUsers, 
  FaHandshake, 
  FaGlobe, 
  FaTractor, 
  FaOilCan, 
  FaBuilding, 
  FaStore, 
  FaLeaf, 
  FaPeopleCarry, 
  FaHeart, 
  FaStar, 
  FaPhone, 
  FaFileAlt, 
  FaEnvelope, 
  FaMapMarkerAlt 
} from "react-icons/fa";
import { 
  FaLinkedinIn, 
  FaTwitter, 
  FaFacebookF 
} from "react-icons/fa";

const AboutSection: React.FC = () => {
  useEffect(() => {
    // Loading bar animation
    const handleLoad = () => {
      const loadingBar = document.getElementById('loadingBar');
      if (loadingBar) {
        loadingBar.style.width = '100%';
        setTimeout(() => {
          loadingBar.style.opacity = '0';
          setTimeout(() => loadingBar.remove(), 300);
        }, 300);
      }
    };

    // Custom cursor
    const handleMouseMove = (e: MouseEvent) => {
      const cursor = document.getElementById('cursor');
      const follower = document.getElementById('cursorFollower');

      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }

      setTimeout(() => {
        if (follower) {
          follower.style.left = e.clientX + 'px';
          follower.style.top = e.clientY + 'px';
        }
      }, 100);
    };

    // Hover effects for links and buttons
    const addHoverEffects = () => {
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => {
          const cursor = document.getElementById('cursor');
          const follower = document.getElementById('cursorFollower');
          if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
          if (follower) follower.style.transform = 'translate(-50%, -50%) scale(1.2)';
        });

        el.addEventListener('mouseleave', () => {
          const cursor = document.getElementById('cursor');
          const follower = document.getElementById('cursorFollower');
          if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1)';
          if (follower) follower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
      });
    };

    // Animate stats counting
    function animateStats() {
      const stats = document.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        const target = parseInt(stat.textContent?.replace(/[^0-9]/g, '') || '0');
        let current = 0;
        const increment = Math.ceil(target / 50);

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            stat.textContent = stat.textContent?.replace(/[0-9]+/, target.toString()) || '';
            clearInterval(timer);
          } else {
            stat.textContent = stat.textContent?.replace(/[0-9]+/, current.toString()) || '';
          }
        }, 30);
      });
    }

    // Intersection observer for stats animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const targetElement = document.querySelector('.bg-primary-800');
    if (targetElement) {
      observer.observe(targetElement);
    }

    // Counter animation
    const counters = document.querySelectorAll<HTMLElement>(".stat-number");
    const speed = 200;

    counters.forEach((counter) => {
      const animate = () => {
        const target = +counter.getAttribute("data-target")!;
        const count = +counter.innerText;

        const increment = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment).toString();
          setTimeout(animate, 20);
        } else {
          counter.innerText = target.toString();
        }
      };
      animate();
    });

    // Add event listeners
    window.addEventListener('load', handleLoad);
    document.addEventListener('mousemove', handleMouseMove);
    addHoverEffects();

    // Cleanup function
    return () => {
      window.removeEventListener('load', handleLoad);
      document.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="spacer" id="about">
      <div className="custom-cursor" id="cursor"></div>
      <div className="cursor-follower" id="cursorFollower"></div>
      <div className="loading-bar" id="loadingBar"></div>
      <div className="luxury-bg">
        <div className="gold-circle"></div>
        <div className="emerald-circle"></div>
        <div className="diamond-circle"></div>
      </div>

      <section className="about-section">
        <div className="about-container">
          <div className="parallax-element" data-depth="0.1">
            <h1 className="about-title">
              <span className="text-gradients">About</span> <br />
              <span className="text-primary-light">Our Company</span>
            </h1>
          </div>

          <div className="parallax-element" data-depth="0.2">
            <p className="about-description">
              Global Ventures Group is a diversified enterprise that brings together decades of expertise across
              four core industries to deliver comprehensive solutions and create lasting value for our clients
              and communities worldwide.
            </p>
          </div>

          <div className="parallax-element" data-depth="0.3">
            <div className="about-buttons">
              <button className="btn-gradient">
                Our Story <FaArrowRight className="ml-2" />
              </button>
              <button className="btn-glass">
                <FaUsers className="mr-2" /> Meet Our Team
              </button>
            </div>
          </div>
        </div>

        <div className="floating-icon floating-gold">
          < FaHandshake/>
        </div>
        <div className="floating-icon floating-emerald" style={{ animationDelay: "1s" }}>
          <FaGlobe/>
        </div>
      </section>


      <section className="expertise-section">
        <div className="expertise-container">
          <div className="expertise-header">
            <h2 className="expertise-title">
              Our <span className="text-gradient">Diversified</span> Expertise
            </h2>
            <p className="expertise-subtitle">
              With over 25 years of experience, we&apos;ve built a reputation for excellence across multiple sectors,
              combining traditional expertise with modern innovation to serve our clients better.
            </p>
          </div>

          <div className="expertise-grid">
            <div className="stat-card group">
              <div className="stat-number text-accent-gold" data-target="25">0</div>
              <div className="stat-label group-hover-gold">Years Experience</div>
            </div>
              
            <div className="stat-card group">
              <div className="stat-number text-accent-emerald" data-target="4">0</div>
              <div className="stat-label group-hover-emerald">Core Industries</div>
            </div>

            <div className="stat-card group">
              <div className="stat-number text-accent-diamond" data-target="15">0</div>
              <div className="stat-label group-hover-diamond">Countries Served</div>
            </div>

            <div className="stat-card group">
              <div className="stat-number text-accent-gold" data-target="500">0</div>
              <div className="stat-label group-hover-gold">Team Members</div>
            </div>
          </div>
        </div>
      </section>

      <section className="industries-section">
        <div className="industries-container">
          <div className="industries-header">
            <h2 className="industries-title">
              Our <span className="text-gradient">Core</span> Industries
            </h2>
            <p className="industries-subtitle">
              We operate across four distinct but complementary sectors, each bringing unique value and expertise
              to create a comprehensive service offering for our clients.
            </p>
          </div>

          <div className="industry-grid">


            <div className="industry-card group emerald">
              <div className="card-overlay"></div>
              <div className="card-content">
                <div className="card-icon bg-emerald">
                  <FaTractor />
                </div>
                <h3 className="card-title">Agriculture</h3>
                <p className="card-text">
                  We manage large-scale farming operations using modern agricultural techniques to produce
                  high-quality crops while maintaining sustainable practices. Our farms employ advanced irrigation
                  systems and soil management to ensure optimal yield and environmental responsibility.
                </p>
                <div className="card-meta">
                  <span className="card-meta-accent">Sustainable</span>
                  <span className="card-meta-secondary">5000+ Hectares</span>
                </div>
              </div>
            </div>


            <div className="industry-card group gold">
              <div className="card-overlay"></div>
              <div className="card-content">
                <div className="card-icon bg-gold">
                  <FaOilCan />
                </div>
                <h3 className="card-title">Oil & Gas</h3>
                <p className="card-text">
                  Our energy division focuses on responsible exploration and production of oil and gas resources.
                  We utilize cutting-edge technology to maximize efficiency while prioritizing safety and environmental
                  protection. Our operations span multiple regions with a commitment to sustainable energy practices.
                </p>
                <div className="card-meta">
                  <span className="card-meta-accent">Responsible</span>
                  <span className="card-meta-secondary">Global Operations</span>
                </div>
              </div>
            </div>

            
            <div className="industry-card group diamond">
              <div className="card-overlay"></div>
              <div className="card-content">
                <div className="card-icon bg-diamond">
                  <FaBuilding />
                </div>
                <h3 className="card-title">Estate Management</h3>
                <p className="card-text">
                  We provide comprehensive property management services for commercial and residential properties.
                  Our team handles everything from maintenance and tenant relations to strategic property development
                  and investment planning, ensuring optimal returns for property owners.
                </p>
                <div className="card-meta">
                  <span className="card-meta-accent">Comprehensive</span>
                  <span className="card-meta-secondary">2M+ Sq Ft Managed</span>
                </div>
              </div>
            </div>

            
            <div className="industry-card group emerald">
              <div className="card-overlay"></div>
              <div className="card-content">
                <div className="card-icon bg-emerald">
                  <FaStore />
                </div>
                <h3 className="card-title">General Merchant</h3>
                <p className="card-text">
                  Our trading division handles a wide range of goods and services, from agricultural products
                  to industrial supplies. We act as a reliable partner for businesses seeking quality products
                  and efficient supply chain solutions, leveraging our diverse industry connections.
                </p>
                <div className="card-meta">
                  <span className="card-meta-accent">Reliable</span>
                  <span className="card-meta-secondary">1000+ Products</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="values-section">
  <div className="values-container">
    <div className="values-grid">
      

      <div className="values-content">
        <h2 className="values-title">
          Our <span className="text-gradient">Values</span> & Approach
        </h2>

        <div className="values-list">
          

          <div className="value-card hover-3d">
            <div className="value-flex">
              <div className="value-icon bg-gold">
                <FaHandshake />
              </div>
              <div>
                <h4 className="value-subtitle">Integrity First</h4>
                <p className="value-text">
                  We believe in doing business the right way - with honesty, transparency, and ethical practices 
                  in every transaction and relationship.
                </p>
              </div>
            </div>
          </div>

          
          <div className="value-card hover-3d">
            <div className="value-flex">
              <div className="value-icon bg-emerald">
                <FaLeaf />
              </div>
              <div>
                <h4 className="value-subtitle">Sustainability</h4>
                <p className="value-text">
                  Environmental responsibility is at the core of our operations. We implement sustainable practices 
                  across all our industries to protect our planet for future generations.
                </p>
              </div>
            </div>
          </div>

          
          <div className="value-card hover-3d">
            <div className="value-flex">
              <div className="value-icon bg-diamond">
                <FaPeopleCarry />
              </div>
              <div>
                <h4 className="value-subtitle">Community Focus</h4>
                <p className="value-text">
                  We&apos;re committed to supporting the communities where we operate through job creation, 
                  local partnerships, and community development initiatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="values-visual">
        <div className="visual-card">
          <div className="visual-content">
            <FaUsers />
            <h3 className="visual-title">Our People Matter</h3>
            <p className="visual-text">
              500+ dedicated professionals working together to deliver excellence
            </p>
          </div>
        </div>

        <div className="float-icon gold heart">
          <FaHeart />
        </div>
        <div className="float-icon emerald star" style={{ animationDelay: "1s" }}>
          <FaStar />
        </div>
      </div>
    </div>
  </div>
      </section>



      <section className="choose-us-section">
        <div className="choose-us-container">
          <div className="choose-us-card">
            <div className="choose-us-overlay"></div>
            <div className="choose-us-content">
              <h2 className="choose-us-title">
                Why <span className="choose-us-gradient">Choose Us</span>
              </h2>
              <p className="choose-us-text">
                Our diversified approach allows us to offer integrated solutions that
                single-industry companies cannot match. We bring together expertise
                from multiple sectors to solve complex challenges and create
                comprehensive value for our clients.
              </p>
              <div className="choose-us-buttons">
                <button className="choose-us-btn-primary">
                  Contact Us
                  <FaPhone className="ml-2" />
                </button>
                <button className="choose-us-btn-secondary">
                  <FaFileAlt className="mr-2" />
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-section">
        <div className="footer-container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <div className="footer-dot"></div>
                <span>ADEBISI AMSEED GLOBAL LTD</span>
              </div>
              <p className="footer-text">
                A diversified enterprise delivering excellence across agriculture, energy, real estate,
                and commerce with integrity and innovation.
              </p>
            </div>

            <div>
              <h4 className="footer-title">Our Industries</h4>
              <ul className="footer-links">
                <li className="md-2"><FaTractor className="mr-2" />Agriculture</li>
                <li className="md-2"><FaOilCan className="mr-2" />Oil & Gas</li>
                <li className="md-2"><FaBuilding className="mr-2" />Estate Management</li>
                <li className="md-2"><FaStore className="mr-2" />General Merchant</li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Get In Touch</h4>
              <ul className="footer-links">
                <li className="md-2"><FaEnvelope className="mr-2" />info@globalventures.com</li>
                <li className="md-2"><FaPhone className="mr-2" />+1 (555) 123-4567</li>
                <li className="md-2"><FaMapMarkerAlt className="mr-2" />Global Headquarters</li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Follow Us</h4>
              <div className="footer-socials">
                <div className="mr-2"><FaLinkedinIn /></div>
                <div className="mr-2"><FaTwitter /></div>
                <div className="mr-2"><FaFacebookF /></div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="md-2">
              © 2025 Global Ventures Group. All rights reserved.
              <span>Building value across industries.</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;
