/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Activity, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Youtube,
  Award,
  Stethoscope,
  Dumbbell,
  Users,
  Target,
  MessageSquare
} from "lucide-react";

const services = [
  { icon: Activity, title: "Sports Injury Rehabilitation", desc: "Expert care to get you back on the field faster." },
  { icon: Stethoscope, title: "Back & Neck Pain", desc: "Targeted therapy to restore spinal health and mobility." },
  { icon: Award, title: "Post-Surgery Rehab", desc: "Managed recovery plans to ensure optimal healing." },
  { icon: Dumbbell, title: "Joint & Muscle Therapy", desc: "Relieve tension and strengthen your physical foundation." },
  { icon: Users, title: "Manual Therapy", desc: "Hands-on techniques for effective pain relief." },
  { icon: Target, title: "Exercise & Mobility", desc: "Personalized training for long-term strength." },
  { icon: CheckCircle2, title: "Posture Correction", desc: "Align your body for a pain-free daily life." },
  { icon: MessageSquare, title: "Chronic Pain Management", desc: "Comprehensive strategies for lasting comfort." },
];

const socialLinks = [
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/physiofix_45?igsh=NXZsczlxYjl6cTE4&utm_source=chatgpt.com" },
  { name: "Facebook", icon: Facebook, url: "https://www.facebook.com/share/1bZYrmL9md/?utm_source=chatgpt.com" },
  { name: "TikTok", icon: Activity, url: "https://www.tiktok.com/@physiofix26?_r=1&_t=ZS-9654wIuH3v2&utm_source=chatgpt.com" },
  { name: "YouTube", icon: Youtube, url: "https://youtube.com/@physiofix-i4z?si=OzTwF65RUVjaZidL&utm_source=chatgpt.com" },
];

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-brand-secondary">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-teal-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
              <Activity size={24} />
            </div>
            <span className="text-2xl font-bold font-display text-brand-secondary tracking-tight">Physio<span className="text-brand-primary">Fix</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#services" className="hover:text-brand-primary transition-colors">Services</a>
            <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
            <a href="#pricing" className="hover:text-brand-primary transition-colors">Pricing</a>
            <button 
              onClick={() => window.location.href = 'tel:0336-3317542'}
              className="bg-brand-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-secondary transition-all shadow-lg shadow-teal-100 flex items-center gap-2"
            >
              <Phone size={16} />
              Book Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 medical-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-teal-100 text-brand-secondary px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
              Accepting New Patients
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-brand-secondary mb-6 leading-[1.1]">
              Move Better, <br />
              <span className="text-brand-primary italic">Live Pain-Free.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Experience professional physiotherapy care led by <span className="font-semibold text-brand-secondary">Dr. Duaa Shanza</span>. 
              Personalized treatment plans designed to restore your mobility and strength.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => window.location.href = 'tel:0336-3317542'}
                className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-brand-secondary transition-all shadow-xl shadow-teal-200 flex items-center justify-center gap-3"
              >
                <Phone size={20} />
                Book Appointment
              </button>
              <a 
                href="#services"
                className="px-8 py-4 rounded-2xl font-bold text-lg text-brand-secondary border-2 border-teal-100 hover:border-brand-primary transition-all flex items-center justify-center gap-2"
              >
                Our Services
                <ChevronRight size={20} />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] bg-brand-surface border-4 border-white shadow-2xl relative overflow-hidden">
               {/* Abstract background for missing image */}
               <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center p-12">
                  <motion.div 
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-full h-full border-4 border-dashed border-teal-200 rounded-full flex items-center justify-center"
                  >
                    <Activity size={120} className="text-brand-primary opacity-20" />
                  </motion.div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                    <Activity size={64} className="text-brand-primary mb-6" />
                    <h3 className="text-2xl font-display font-bold text-brand-secondary">PhysioFix Clinic</h3>
                    <p className="text-teal-600 font-medium italic mt-2">Expert Care for Every Patient</p>
                  </div>
               </div>
            </div>
            
            {/* Floating stats cards */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-teal-50 flex items-center gap-4">
              <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center text-brand-primary">
                <Users size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Patients Treated</p>
                <p className="text-xl font-bold text-brand-secondary">1000+</p>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-teal-50 flex items-center gap-4">
              <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center text-brand-primary">
                <Award size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Certifications</p>
                <p className="text-xl font-bold text-brand-secondary">Professional</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-secondary mb-4 underline decoration-brand-accent decoration-4 underline-offset-8">Why Choose PhysioFix?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto italic">Delivering compassionate care using modern rehabilitation techniques.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Experienced Physiotherapy Care",
              "Personalized Treatment Plans",
              "Modern Rehab Techniques",
              "Comfortable Clinical Environment",
              "Affordable Consultation",
              "Focused on Long-Term Recovery"
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="flex items-center gap-4 p-6 bg-brand-surface rounded-2xl border border-teal-100"
              >
                <div className="bg-brand-primary/10 p-2 rounded-lg">
                  <CheckCircle2 className="text-brand-primary" size={24} />
                </div>
                <span className="font-semibold text-brand-secondary">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-teal-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Our Services</p>
              <h2 className="text-4xl font-bold text-brand-secondary">Specialized Care for All Ages</h2>
            </div>
            <p className="text-gray-600 max-w-md">We provide a wide range of services to help you recover from injury and improve your physical well-being.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="group bg-white p-8 rounded-3xl border border-teal-50 hover:border-brand-primary/30 transition-all hover:shadow-2xl hover:shadow-teal-100/50"
              >
                <div className="w-14 h-14 bg-brand-surface rounded-2xl flex items-center justify-center text-brand-primary mb-6 transition-transform group-hover:scale-110">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-brand-secondary mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-secondary">Simple, Transparent Pricing</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white p-10 rounded-[2.5rem] border-2 border-teal-50 shadow-xl flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-brand-surface rounded-full flex items-center justify-center text-brand-primary mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold text-brand-secondary mb-2">Consultation</h3>
              <p className="text-gray-500 mb-6">Initial assessment and diagnosis</p>
              <div className="text-5xl font-bold text-brand-primary mb-8">
                <span className="text-2xl align-top mr-1">Rs.</span>1000
              </div>
              <ul className="space-y-4 mb-10 text-left w-full">
                <li className="flex items-center gap-3 text-gray-600 font-medium">
                  <CheckCircle2 size={18} className="text-brand-primary" />
                  Full medical history review
                </li>
                <li className="flex items-center gap-3 text-gray-600 font-medium">
                  <CheckCircle2 size={18} className="text-brand-primary" />
                  Physical assessment
                </li>
              </ul>
              <button 
                onClick={() => window.location.href = 'tel:0336-3317542'}
                className="mt-auto w-full py-4 bg-brand-surface text-brand-primary rounded-2xl font-bold hover:bg-brand-primary hover:text-white transition-all"
              >
                Book Consultation
              </button>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-brand-secondary p-10 rounded-[2.5rem] shadow-2xl shadow-brand-secondary/20 flex flex-col items-center text-center text-white ring-4 ring-brand-primary/20"
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-brand-accent mb-6">
                <Activity size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Treatment Session</h3>
              <p className="text-teal-200 mb-6 font-medium">Focused rehabilitation and therapy</p>
              <div className="text-5xl font-bold text-brand-accent mb-8">
                <span className="text-2xl align-top mr-1 text-white/70">Rs.</span>1000
              </div>
              <ul className="space-y-4 mb-10 text-left w-full">
                <li className="flex items-center gap-3 text-teal-50 font-medium">
                  <CheckCircle2 size={18} className="text-brand-accent" />
                  Manual therapy session
                </li>
                <li className="flex items-center gap-3 text-teal-50 font-medium">
                  <CheckCircle2 size={18} className="text-brand-accent" />
                  Exercise demonstration
                </li>
                <li className="flex items-center gap-3 text-teal-50 font-medium">
                  <CheckCircle2 size={18} className="text-brand-accent" />
                  Long-term recovery plan
                </li>
              </ul>
              <button 
                onClick={() => window.location.href = 'tel:0336-3317542'}
                className="mt-auto w-full py-4 bg-brand-primary text-white rounded-2xl font-bold hover:bg-white hover:text-brand-secondary transition-all"
              >
                Start Treatment
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info Grid (Timings & About) */}
      <section id="about" className="py-24 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-teal-100">
            <div className="inline-flex p-4 bg-brand-surface rounded-2xl text-brand-primary mb-8">
              <Clock size={32} />
            </div>
            <h2 className="text-3xl font-bold text-brand-secondary mb-6 italic">Clinic Timings</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <span className="text-gray-600 font-semibold">Monday – Saturday</span>
                <span className="text-brand-primary font-bold">6:00 PM – 10:00 PM</span>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <span className="text-gray-600 font-semibold">Sunday</span>
                <span className="text-red-500 font-bold">Closed</span>
              </div>
            </div>
            <div className="mt-12 p-6 bg-teal-50 rounded-2xl border border-teal-100 flex items-start gap-4">
              <Phone className="text-brand-primary shrink-0 mt-1" size={20} />
              <div>
                <p className="font-bold text-brand-secondary">Call to Book</p>
                <p className="text-brand-primary font-bold text-xl">0336-3317542</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Our Mission</p>
            <h2 className="text-4xl font-bold text-brand-secondary mb-8">Professional Care with Personal Dedication</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              At <span className="font-bold text-brand-primary">PhysioFix</span>, our mission is to help every patient regain confidence, strength, and freedom of movement through expert physiotherapy and dedicated care.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-brand-secondary mb-2">12+</p>
                <p className="text-gray-500 font-bold uppercase text-xs tracking-wider">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-secondary mb-2">1k+</p>
                <p className="text-gray-500 font-bold uppercase text-xs tracking-wider">Happy Patients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold text-brand-secondary mb-6">Find Us on the Map</h2>
              <p className="text-gray-600 mb-8 text-lg">Visit our clinic for professional assessment and treatment in a comfortable environment.</p>
              <a 
                href="https://maps.app.goo.gl/h1XBiwBiJtKVwWuw7?g_st=ac&utm_source=chatgpt.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-secondary transition-all"
              >
                <MapPin size={20} />
                Open in Google Maps
              </a>
            </div>
            <div className="md:w-1/2 w-full aspect-video md:aspect-square bg-gray-100 rounded-[3rem] overflow-hidden shadow-inner border-[12px] border-teal-50 relative group">
              {/* This is a visual representation since we can't embed the real map easily without an iframe/key constraints in this simple demo, but we'll style it like a map UI */}
              <div className="absolute inset-0 bg-[url('https://api.dicebear.com/7.x/shapes/svg?seed=physioMap')] opacity-10 bg-repeat bg-[length:100px_100px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="relative">
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <MapPin size={64} className="text-brand-primary drop-shadow-xl" strokeWidth={2.5} />
                    </motion.div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-4 h-2 bg-black/10 rounded-full blur-sm" />
                 </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                 <p className="text-brand-secondary font-bold mb-1">PhysioFix Clinic</p>
                 <p className="text-gray-500 text-sm italic">Tap pin to open navigation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-secondary text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
                  <Activity size={24} />
                </div>
                <span className="text-2xl font-bold font-display tracking-tight text-white italic">PhysioFix</span>
              </div>
              <p className="text-teal-100/70 max-w-sm mb-8 leading-relaxed italic">
                Our mission is to help every patient regain confidence, strength, and freedom of movement through expert physiotherapy.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a 
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-teal-200 hover:bg-brand-primary hover:text-white transition-all shadow-lg"
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-teal-100/70">
                  <Phone size={18} className="text-brand-accent" />
                  0336-3317542
                </li>
                <li className="flex items-center gap-3 text-teal-100/70 font-semibold italic">
                  <MapPin size={18} className="text-brand-accent" />
                  Find Us on Maps
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-4 text-sm text-teal-100/70">
                <li className="hover:text-brand-accent cursor-pointer transition-colors">Sports Recovery</li>
                <li className="hover:text-brand-accent cursor-pointer transition-colors">Post-Surgery</li>
                <li className="hover:text-brand-accent cursor-pointer transition-colors">Back/Neck Pain</li>
                <li className="hover:text-brand-accent cursor-pointer transition-colors">Chronic Pain</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-teal-100/40 uppercase tracking-widest">
            <p>© 2026 PhysioFix. All rights reserved.</p>
            <p>Led by Dr. Duaa Shanza</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
