import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Legal = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-12">Mentions Légales</h1>
          
          <div className="prose prose-gold max-w-none space-y-8 text-gray-600 font-light leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">1. Éditeur du site</h2>
              <p>
                Le site web Mylen R est édité par l'entreprise Mylen R, située à Almadies, Dakar, Sénégal.
                <br />
                Responsable de la publication : Direction Mylen R.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">2. Hébergement</h2>
              <p>
                Ce site est hébergé sur les infrastructures de Google Cloud Platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">3. Propriété intellectuelle</h2>
              <p>
                L'ensemble de ce site relève de la législation internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-dark mb-4">4. Contact</h2>
              <p>
                Pour toute question, vous pouvez nous contacter par téléphone au +221 33 000 00 00 ou par email à contact@mylenr.sn.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Legal;
