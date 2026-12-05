/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OFFICIAL_CONTACT, PageId, ServiceItem } from './data/siteData';
import { GoldParticlesCanvas } from './components/Effects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SplashScreen } from './components/SplashScreen';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { NailHealthPage } from './pages/NailHealthPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { ProfessionalPage } from './pages/ProfessionalPage';
import { AdminPage } from './pages/AdminPage';

const VALID_PAGES: PageId[] = [
  'inicio',
  'profissional',
  'servicos',
  'galeria',
  'saude',
  'contato',
  'agendamento',
  'admin',
];

function getInitialPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'inicio';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'inicio';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPageFromHash);
  const [selectedService, setSelectedService] = useState<ServiceItem['id'] | null>(null);
  const [whatsappNumber, setWhatsappNumber] = useState<string>(OFFICIAL_CONTACT.whatsappDigits);
  const [showSplash, setShowSplash] = useState<boolean>(true);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId, serviceId?: ServiceItem['id']) => {
    if (serviceId) {
      setSelectedService(serviceId);
    } else if (page !== 'servicos' && page !== 'agendamento') {
      setSelectedService(null);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookSpecificService = (serviceId: ServiceItem['id']) => {
    setSelectedService(serviceId);
    navigateTo('agendamento', serviceId);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#060504] text-[#F7F2E8] overflow-x-hidden">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Ambient subtle golden bokeh particles */}
      <GoldParticlesCanvas />

      {/* Persistent Luxury Header */}
      <Header currentPage={currentPage} onNavigate={(page) => navigateTo(page)} />

      {/* Independent Functional Pages with Smooth Transitions */}
      <main className="relative z-20 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'inicio' && (
              <HomePage onNavigate={(page, svc) => navigateTo(page, svc)} />
            )}
            {currentPage === 'profissional' && (
              <ProfessionalPage
                whatsappNumber={whatsappNumber}
                onNavigate={(page) => navigateTo(page)}
              />
            )}
            {currentPage === 'servicos' && (
              <ServicesPage
                highlightedService={selectedService}
                onBookService={handleBookSpecificService}
                onNavigate={(page) => navigateTo(page)}
              />
            )}
            {currentPage === 'galeria' && (
              <GalleryPage onNavigate={(page) => navigateTo(page)} />
            )}
            {currentPage === 'saude' && (
              <NailHealthPage onNavigate={(page) => navigateTo(page)} />
            )}
            {currentPage === 'contato' && (
              <ContactPage
                whatsappNumber={whatsappNumber}
                onUpdateWhatsappNumber={setWhatsappNumber}
                onNavigate={(page) => navigateTo(page)}
              />
            )}
            {currentPage === 'agendamento' && (
              <BookingPage
                initialServiceId={selectedService}
                whatsappNumber={whatsappNumber}
              />
            )}
            {currentPage === 'admin' && (
              <AdminPage onNavigate={(page) => navigateTo(page)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Luxury Footer */}
      <Footer onNavigate={(page) => navigateTo(page)} />

      {/* Accessible Floating WhatsApp Button across all pages */}
      <FloatingWhatsApp
        whatsappNumber={whatsappNumber}
        onNavigate={(page) => navigateTo(page)}
      />
    </div>
  );
}
