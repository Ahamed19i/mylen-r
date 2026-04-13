import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-12">Politique de Confidentialité</h1>
          
          <div className="prose prose-gold max-w-none space-y-8 text-gray-600 font-light leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">1. Collecte des données</h2>
              <p>
                Nous collectons les informations que vous nous fournissez directement via notre formulaire de réservation (nom, téléphone, service souhaité).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">2. Utilisation des données</h2>
              <p>
                Les données collectées sont uniquement utilisées pour traiter vos demandes de rendez-vous et vous contacter dans le cadre de nos services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">3. Protection des données</h2>
              <p>
                Mylen R s'engage à protéger la confidentialité de vos informations personnelles et à ne jamais les partager avec des tiers sans votre consentement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">4. Vos droits</h2>
              <p>
                Conformément à la réglementation, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
