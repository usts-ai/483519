import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQrcode, faShieldHalved, faChartLine } from '@fortawesome/free-solid-svg-icons';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { StatCard } from '../components/StatCard';
import { PerformanceChart } from '../components/PerformanceChart';
import { AttendanceChart } from '../components/AttendanceChart';
import { LearnerTable } from '../components/LearnerTable';
import { PlanningCalendar } from '../components/PlanningCalendar';
import { CourseLibrary } from '../components/CourseLibrary';
import { EnterprisePanel } from '../components/EnterprisePanel';
import { stats } from '../data/mockData';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80';

export function DashboardPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: '#f0f9ff' }}>
      <Header />

      <main className="pt-20 sm:pt-24">
        <section
          id="dashboard"
          ref={heroRef}
          className="relative min-h-[70vh] sm:min-h-[75vh] flex items-center overflow-hidden"
        >
          <motion.div className="absolute inset-0 z-0" style={{ y: heroY, opacity: heroOpacity }}>
            <img
              src={HERO_IMAGE}
              alt="Salle de formation"
              className="w-full h-full object-cover scale-110"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(135,206,250,0.92) 0%, rgba(102,187,106,0.85) 50%, rgba(255,215,0,0.4) 100%)',
              }}
            />
          </motion.div>

          <motion.div
            className="absolute inset-0 z-[1] pointer-events-none"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)',
              ],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <motion.div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <motion.span
                className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold text-white/90 mb-4"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Plateforme Moodle — Administration
              </motion.span>
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {['Pilotez', 'la', 'formation', 'avec', 'clarte'].map((word, i) => (
                  <motion.span
                    key={word}
                    className="inline-block mr-2 sm:mr-3"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>
              <motion.p
                className="mt-4 sm:mt-6 text-base sm:text-lg text-white/90 max-w-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Gestion des apprenants, plannings Qualiopi, bibliotheque streaming
                et contrats d alternance — tout en un seul tableau de bord.
              </motion.p>
              <motion.div
                className="flex flex-wrap gap-3 mt-6 sm:mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                {[
                  { icon: faQrcode, label: 'Emargement QR' },
                  { icon: faShieldHalved, label: 'Audit Qualiopi' },
                  { icon: faChartLine, label: 'Rapports auto' },
                ].map((badge) => (
                  <motion.span
                    key={badge.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
                    style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.35)' }}
                  >
                    <FontAwesomeIcon icon={badge.icon} />
                    {badge.label}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 h-24 z-10"
            style={{ background: 'linear-gradient(to top, #f0f9ff, transparent)' }}
          />
        </section>

        <section className="relative z-20 -mt-8 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} index={i} />
            ))}
          </motion.div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
          <motion.div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <motion.div className="lg:col-span-2">
              <PerformanceChart />
            </motion.div>
            <AttendanceChart />
          </motion.div>
        </section>

        <section id="apprenants" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
          <LearnerTable />
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.div id="planning">
              <PlanningCalendar />
            </motion.div>
            <motion.div id="entreprises">
              <EnterprisePanel />
            </motion.div>
          </motion.div>
        </section>

        <section id="cours" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 mb-8">
          <CourseLibrary />
        </section>
      </main>

      <Footer />
    </div>
  );
}
