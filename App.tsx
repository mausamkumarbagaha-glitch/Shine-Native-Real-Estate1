/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Search, 
  MapPin, 
  Home, 
  Building2, 
  ShieldCheck, 
  Clock, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  ArrowRight,
  Menu,
  X,
  Star,
  CheckCircle2
} from "lucide-react";
import { useState, useEffect } from "react";

// Types
interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  type: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  tag: "Featured" | "New" | "Sold Out";
}

const properties: Property[] = [
  {
    id: 1,
    title: "Skyline Residency",
    location: "Worli, Mumbai",
    price: "₹8.5 Cr",
    type: "Apartment",
    beds: 3,
    baths: 3,
    sqft: "2,400",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    tag: "Featured"
  },
  {
    id: 2,
    title: "The Emerald Villa",
    location: "Jubilee Hills, Hyderabad",
    price: "₹12.0 Cr",
    type: "Villa",
    beds: 5,
    baths: 6,
    sqft: "5,500",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
    tag: "New"
  },
  {
    id: 3,
    title: "Greenwood Estate",
    location: "Whitefield, Bangalore",
    price: "₹4.2 Cr",
    type: "Penthouse",
    beds: 4,
    baths: 4,
    sqft: "3,200",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    tag: "Featured"
  },
  {
    id: 4,
    title: "Heritage Heights",
    location: "Golf Course Road, Gurgaon",
    price: "₹6.8 Cr",
    type: "Apartment",
    beds: 3,
    baths: 4,
    sqft: "2,800",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    tag: "New"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("Property Type");
  const [filteredProperties, setFilteredProperties] = useState(properties);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = () => {
    const filtered = properties.filter((property) => {
      const matchesLocation = property.location.toLowerCase().includes(searchLocation.toLowerCase()) || 
                             property.title.toLowerCase().includes(searchLocation.toLowerCase());
      const matchesType = searchType === "Property Type" || property.type === searchType;
      return matchesLocation && matchesType;
    });
    setFilteredProperties(filtered);
    
    // Scroll to properties section after search
    const propertiesSection = document.getElementById("properties");
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-500 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl tracking-tight leading-none ${scrolled ? "text-slate-900" : "text-white sm:text-slate-900"}`}>
                SHINE NATIVE
              </span>
              <span className={`text-[10px] font-medium tracking-[0.2em] uppercase ${scrolled ? "text-blue-600" : "text-blue-100 sm:text-blue-600"}`}>
                Clarity that stays with you
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Home", "Properties", "Services", "About", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  scrolled ? "text-slate-600" : "text-white sm:text-slate-600"
                }`}
              >
                {item}
              </a>
            ))}
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95">
              List Property
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu className={scrolled ? "text-slate-900" : "text-white"} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white border-t p-4 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {["Home", "Properties", "Services", "About", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-slate-600 font-medium py-2 px-4 hover:bg-slate-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-blue-600 text-white w-full py-3 rounded-lg font-semibold">
              List Property
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern Indian Luxury Apartment" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-blue-600/20 backdrop-blur-sm text-blue-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-blue-500/30">
              Premium Real Estate India
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-400">Perfect Home</span> With Clarity.
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Shine Native brings you the most exclusive properties across India's top cities. 
              Transparent dealings, native expertise, and clarity that stays with you.
            </p>

            {/* Search Bar */}
            <div className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl">
              <div className="flex-1 flex items-center px-4 gap-3 border-b md:border-b-0 md:border-r border-slate-100 py-3 md:py-0">
                <MapPin className="text-blue-600 w-5 h-5 flex-shrink-0" />
                <input 
                  type="text" 
                  placeholder="Location (e.g. Mumbai, Gurgaon)" 
                  className="w-full outline-none text-sm font-medium"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <div className="flex-1 flex items-center px-4 gap-3 py-3 md:py-0">
                <Home className="text-blue-600 w-5 h-5 flex-shrink-0" />
                <select 
                  className="w-full outline-none text-sm font-medium bg-transparent appearance-none cursor-pointer"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                >
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                </select>
              </div>
              <button 
                onClick={handleSearch}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all active:scale-95"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Properties Sold", value: "1,200+" },
              { label: "Happy Clients", value: "950+" },
              { label: "Cities Covered", value: "15+" },
              { label: "Years Experience", value: "12+" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Properties</h2>
              <p className="text-slate-500 max-w-xl">
                Handpicked premium properties that define luxury and comfort in the heart of India's most vibrant cities.
              </p>
            </div>
            <button className="text-blue-600 font-bold flex items-center gap-2 group">
              View All Properties 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => (
                <motion.div 
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${
                        property.tag === "Featured" ? "bg-blue-600" : "bg-yellow-500"
                      }`}>
                        {property.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-bold text-blue-600">
                      {property.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-1 group-hover:text-blue-600 transition-colors">{property.title}</h3>
                    <div className="flex items-center gap-1 text-slate-400 text-sm mb-4">
                      <MapPin className="w-3 h-3" />
                      {property.location}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex flex-col items-center">
                        <span className="text-xs text-slate-400">Beds</span>
                        <span className="font-bold text-sm">{property.beds}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-xs text-slate-400">Baths</span>
                        <span className="font-bold text-sm">{property.baths}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-xs text-slate-400">Sqft</span>
                        <span className="font-bold text-sm">{property.sqft}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No properties found</h3>
                <p className="text-slate-500 mb-8">We couldn't find any properties matching your search criteria.</p>
                <button 
                  onClick={() => {
                    setSearchLocation("");
                    setSearchType("Property Type");
                    setFilteredProperties(properties);
                  }}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 -skew-x-12 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Native Expertise</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We provide end-to-end real estate solutions tailored for the Indian market, 
              ensuring every step is clear and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Building2 className="w-8 h-8" />,
                title: "Property Buying",
                desc: "Access exclusive listings and get expert guidance through the entire purchase journey."
              },
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: "Legal Consulting",
                desc: "Full transparency in documentation and legal verification for absolute peace of mind."
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Property Management",
                desc: "Hassle-free management for your investments, from tenant search to maintenance."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-600/20">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <button className="text-blue-400 font-bold flex items-center gap-2 hover:text-blue-300 transition-colors">
                  Learn More <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600" 
                  alt="Office" 
                  className="rounded-3xl h-64 w-full object-cover mt-8"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=600" 
                  alt="Meeting" 
                  className="rounded-3xl h-64 w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-3xl shadow-2xl hidden md:block">
                <div className="text-4xl font-bold mb-1">12+</div>
                <div className="text-sm font-medium opacity-80">Years of Trust</div>
              </div>
            </div>
            
            <div>
              <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">About Shine Native</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Clarity That Stays With You, <span className="text-blue-600">Expertise That Guides You.</span>
              </h2>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                Founded on the principles of transparency and deep-rooted market knowledge, Shine Native has become a trusted name in Indian real estate. 
                We don't just sell properties; we build relationships based on clarity and trust.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Deep understanding of local Indian markets",
                  "100% verified property listings",
                  "Transparent pricing and legal processes",
                  "Dedicated relationship managers"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-blue-600 w-5 h-5" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <button className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-all shadow-xl">
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Our Clients Say</h2>
            <p className="text-slate-500">Real stories from people who found their dream homes with us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Malhotra",
                role: "Business Owner",
                text: "Shine Native made the complex process of buying a luxury apartment in Mumbai incredibly simple. Their clarity in every step was refreshing.",
                image: "https://i.pravatar.cc/150?u=rajesh"
              },
              {
                name: "Ananya Sharma",
                role: "Tech Professional",
                text: "The team's native knowledge of Bangalore's real estate market helped me find a home that perfectly fits my lifestyle and budget.",
                image: "https://i.pravatar.cc/150?u=ananya"
              },
              {
                name: "Vikram Singh",
                role: "Investor",
                text: "As an NRI, I needed a partner I could trust blindly. Shine Native provided exactly that. Their property management services are top-notch.",
                image: "https://i.pravatar.cc/150?u=vikram"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 italic mb-8 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-slate-900">{testimonial.name}</div>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-600/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Find Your <br /> Dream Home?</h2>
              <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto">
                Join over 1,000 families who found their perfect space with Shine Native. 
                Get in touch with our experts today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shadow-xl">
                  Contact Us Now
                </button>
                <button className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                  Browse Properties
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 text-slate-400 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-yellow-500 rounded flex items-center justify-center">
                  <Building2 className="text-white w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg text-white leading-none">SHINE NATIVE</span>
                  <span className="text-[8px] font-medium tracking-widest uppercase text-blue-400">Clarity that stays with you</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-8">
                Premium real estate services across India. We bring transparency, trust, and clarity to your property journey.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8">Quick Links</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
                <li><a href="#properties" className="hover:text-blue-400 transition-colors">Properties</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
                <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8">Top Locations</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Mumbai</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Gurgaon</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Bangalore</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Hyderabad</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Pune</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8">Contact Info</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>Level 8, Tower B, DLF Cyber City, Gurgaon, Haryana 122002</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>contact@shinenative.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium uppercase tracking-widest">
            <p>© 2026 Shine Native Real Estate. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
