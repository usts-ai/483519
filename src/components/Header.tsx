import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faTimes,
  faBell,
  faChevronDown,
  faGraduationCap,
  faSearch,
} from '@fortawesome/free-solid-svg-icons';

const navItems = [
  { label: 'Tableau de bord', href: '#dashboard' },
  { label: 'Apprenants', href: '#apprenants' },
  { label: 'Planning', href: '#planning' },
  { label: 'Cours', href: '#cours' },
  { label: 'Entreprises', href: '#entreprises' },
];

const dropdownItems = [
  { label: 'Rapports Qualiopi', href: '#' },
  { label: 'Bulletins automatiques', href: '#' },
  { label: 'Audit qualite', href: '#' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white/70 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <motion.div className="flex items-center justify-between gap-4">
          <motion.a
            href="#dashboard"
            className="flex items-center gap-2.5 shrink-0"
            whileHover={{ scale: 1.03 }}
          >
            <motion.div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg, #87CEFA, #66BB6A)' }}
              animate={{
                boxShadow: [
                  '0 4px 14px rgba(135,206,250,0.4)',
                  '0 4px 20px rgba(102,187,106,0.5)',
                  '0 4px 14px rgba(135,206,250,0.4)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <FontAwesomeIcon icon={faGraduationCap} />
            </motion.div>
            <motion.div className="hidden sm:block">
              <span className="font-bold text-gray-800 text-lg leading-tight">EduFlow</span>
              <span className="block text-[10px] text-gray-500 font-medium tracking-wide">
                MOODLE PLATFORM
              </span>
            </motion.div>
          </motion.a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <motion.button
                type="button"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
                whileHover={{ y: -2 }}
              >
                Rapports
                <motion.span animate={{ rotate: dropdownOpen ? 180 : 0 }}>
                  <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
                </motion.span>
              </motion.button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-1 w-52 rounded-xl bg-white shadow-xl border border-gray-100 overflow-hidden"
                  >
                    {dropdownItems.map((d, i) => (
                      <motion.a
                        key={d.label}
                        href={d.href}
                        className="block px-4 py-3 text-sm text-gray-600 hover:bg-sky-50 hover:text-gray-900"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ x: 4 }}
                      >
                        {d.label}
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.div
              className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-100/80"
              whileHover={{ backgroundColor: 'rgba(135,206,250,0.15)' }}
            >
              <FontAwesomeIcon icon={faSearch} className="text-gray-400 text-sm" />
              <span className="text-sm text-gray-400">Rechercher...</span>
            </motion.div>
            <motion.button
              type="button"
              className="relative w-10 h-10 rounded-xl bg-gray-100/80 flex items-center justify-center text-gray-600"
              whileHover={{ scale: 1.08, backgroundColor: 'rgba(135,206,250,0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              <FontAwesomeIcon icon={faBell} />
              <motion.span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
            <motion.div
              className="hidden sm:flex items-center gap-2 pl-2 border-l border-gray-200"
              whileHover={{ x: 2 }}
            >
              <motion.div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: 'linear-gradient(135deg, #FFD700, #66BB6A)' }}
              >
                AD
              </motion.div>
              <motion.div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-800 leading-tight">Admin Demo</p>
                <p className="text-[10px] text-gray-500">Coordinateur</p>
              </motion.div>
            </motion.div>
            <motion.button
              type="button"
              className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-gray-700 bg-gray-100/80"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.9 }}
            >
              <FontAwesomeIcon icon={mobileOpen ? faTimes : faBars} />
            </motion.button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-gray-100 overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-1">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-sky-50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
