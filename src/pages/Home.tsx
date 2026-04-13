import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  Scissors,
  Sparkles,
  Heart
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  const services = [
    {
      title: "Coupe & Coiffage",
      description: "Des coupes sur mesure adaptées à votre morphologie et à votre style.",
      icon: <Scissors className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Coloration Haute Couture",
      description: "Balayage, ombré et colorations d'exception avec les meilleurs produits.",
      icon: <Sparkles className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Soins Profonds",
      description: "Rituels de soin revitalisants pour une chevelure éclatante de santé.",
      icon: <Heart className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const galleryImages = [
    "/images/ima-style1.jpeg", // Braids/Tresses
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800", // Styling
    "/images/ima-style2.jpeg", // Portrait
    "https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&q=80&w=800", // African Beauty
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800", // Coloration
    "/images/ima-apres.jpeg"  // Salon Interior
  ];

  return (
    <div className="min-h-screen selection:bg-gold selection:text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Salon Interior" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gold-light tracking-[0.4em] uppercase text-xs mb-6 block">
              L'Excellence Capillaire à Dakar
            </span>
            <h1 className="text-5xl md:text-8xl text-white font-serif mb-8 leading-tight">
              Révélez votre <br />
              <span className="italic">beauté singulière</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
              Une expérience de coiffure premium où l'expertise rencontre le luxe pour sublimer chaque mèche.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gold hover:bg-gold-light text-dark px-10 py-4 tracking-widest uppercase text-sm font-medium transition-all duration-300 w-full sm:w-auto"
              >
                Prendre rendez-vous
              </button>
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-white border-b border-white/30 hover:border-white pb-1 tracking-widest uppercase text-sm transition-all w-fit"
              >
                Découvrir nos soins
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-nude">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-gold tracking-widest uppercase text-xs mb-4 block">Nos Prestations</span>
            <h2 className="text-4xl md:text-5xl font-serif">L'Art de la Transformation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="group bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-500 rounded-sm"
              >
                <div className="relative h-64 mb-8 overflow-hidden rounded-sm">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/0 transition-colors" />
                </div>
                <div className="text-gold mb-4">{service.icon}</div>
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center text-xs tracking-widest uppercase font-medium group-hover:text-gold transition-colors"
                >
                  En savoir plus <ChevronRight className="ml-2 w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl">
                <img 
                  src="/images/ima-style1.jpeg" 
                  alt="Mylen R Expertise" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-gold p-12 hidden md:block">
                <span className="text-dark font-serif text-4xl italic">10+</span>
                <p className="text-dark text-xs uppercase tracking-widest mt-2">Années d'Expertise</p>
              </div>
            </div>
            <div>
              <span className="text-gold tracking-widest uppercase text-xs mb-4 block">Notre Histoire</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">L'Excellence au cœur de Dakar</h2>
              <p className="text-gray-600 font-light leading-relaxed mb-6 text-lg">
                Mylen R est plus qu'un simple salon de coiffure. C'est un sanctuaire dédié à la beauté et au bien-être, situé dans le quartier prestigieux des Almadies.
              </p>
              <p className="text-gray-600 font-light leading-relaxed mb-10">
                Notre équipe d'experts passionnés combine les techniques internationales les plus pointues avec une compréhension profonde de la diversité capillaire. Nous croyons que chaque chevelure est unique et mérite un soin d'exception.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-serif text-xl mb-2">Expertise</h4>
                  <p className="text-sm text-gray-500 font-light">Formés aux dernières tendances mondiales.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Produits</h4>
                  <p className="text-sm text-gray-500 font-light">Sélection rigoureuse de marques premium.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-gold tracking-widest uppercase text-xs mb-4 block">Galerie Premium</span>
              <h2 className="text-4xl md:text-5xl font-serif">Inspirations & Créations</h2>
            </div>
            <a href="https://www.instagram.com/mylenr.sn/" target="_blank" rel="noopener noreferrer" className="flex items-center text-sm tracking-widest uppercase text-dark hover:text-gold transition-colors">
              Suivez-nous sur Instagram <Instagram className="ml-2 w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {galleryImages.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[4/5] overflow-hidden rounded-sm relative group cursor-pointer"
              >
                <img 
                  src={img} 
                  alt={`Mylen R Creation ${i}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <Instagram className="text-white w-8 h-8" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="py-24 bg-nude">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <span className="text-gold tracking-widest uppercase text-xs mb-4 block">Contactez-nous</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Nous vous attendons</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="bg-white p-4 rounded-full shadow-sm text-gold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Adresse</h4>
                    <p className="text-gray-600 font-light">Almadies, Dakar, Sénégal</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-white p-4 rounded-full shadow-sm text-gold">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Téléphone</h4>
                    <p className="text-gray-600 font-light">+221 78 794 27 29</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-white p-4 rounded-full shadow-sm text-gold">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Horaires</h4>
                    <p className="text-gray-600 font-light">Lun - Sam : 09h00 - 19h00</p>
                    <p className="text-gray-600 font-light">Dimanche : Fermé</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                <a href="https://wa.me/221787942729" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-full shadow-sm hover:text-gold transition-colors flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-widest font-medium">WhatsApp</span>
                </a>
                <a href="tel:+221787942729" className="bg-white p-4 rounded-full shadow-sm hover:text-gold transition-colors flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-widest font-medium">Appeler</span>
                </a>
                <a href="https://www.instagram.com/mylenr.sn/" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-full shadow-sm hover:text-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>

              {/* Google Maps Embed */}
              <div className="w-full h-64 rounded-sm overflow-hidden shadow-lg grayscale hover:grayscale-0 transition-all duration-700">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3859.434645310619!2d-17.4662772241292!3d14.700864785794713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec1735e93bc0fff%3A0xf9339f037afd024f!2sMylen%20R!5e0!3m2!1sfr!2ssn!4v1713000000000!5m2!1sfr!2ssn" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-white p-10 shadow-xl rounded-sm sticky top-32">
              <h3 className="text-3xl font-serif mb-8 text-center">Réservation Rapide</h3>
              {formStatus === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-serif mb-4">Demande Envoyée !</h4>
                  <p className="text-gray-600 font-light mb-8">Nous vous recontacterons dans les plus brefs délais pour confirmer votre rendez-vous.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="text-gold border-b border-gold pb-1 tracking-widest uppercase text-xs"
                  >
                    Envoyer une autre demande
                  </button>
                </motion.div>
              ) : (
                <form className="space-y-6" onSubmit={handleFormSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-500">Nom Complet</label>
                      <input required type="text" className="w-full border-b border-gray-200 py-2 focus:border-gold outline-none transition-colors" placeholder="Votre nom" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-500">Téléphone</label>
                      <input required type="tel" className="w-full border-b border-gray-200 py-2 focus:border-gold outline-none transition-colors" placeholder="+221 ..." />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Service Souhaité</label>
                    <select className="w-full border-b border-gray-200 py-2 focus:border-gold outline-none transition-colors bg-transparent">
                      <option>Coupe & Coiffage</option>
                      <option>Coloration Haute Couture</option>
                      <option>Soin Capillaire Profond</option>
                      <option>Maquillage & Beauté</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Message (Optionnel)</label>
                    <textarea className="w-full border-b border-gray-200 py-2 focus:border-gold outline-none transition-colors resize-none" rows={3} placeholder="Précisez votre demande..."></textarea>
                  </div>
                  <button 
                    disabled={formStatus === 'sending'}
                    className="w-full bg-dark text-white py-4 tracking-widest uppercase text-sm font-medium hover:bg-gold hover:text-dark transition-all duration-500 disabled:opacity-50"
                  >
                    {formStatus === 'sending' ? 'Envoi en cours...' : 'Envoyer la demande'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <motion.a 
          href="tel:+221787942729"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          className="bg-dark text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
        >
          <Phone className="w-7 h-7" />
          <span className="absolute right-full mr-4 bg-white text-dark px-4 py-2 rounded-lg text-xs font-medium shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Appeler
          </span>
        </motion.a>
        <motion.a 
          href="https://wa.me/221787942729"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-full mr-4 bg-white text-dark px-4 py-2 rounded-lg text-xs font-medium shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            WhatsApp
          </span>
        </motion.a>
      </div>
    </div>
  );
};

export default Home;
