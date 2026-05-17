import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import {
  faLinkedinIn,
  faTwitter,
  faYoutube,
  faFacebookF,
} from '@fortawesome/free-brands-svg-icons';

const footerLinks = [
  {
    title: 'Plateforme',
    links: ['Apprenants', 'Planning', 'Bibliotheque', 'Quiz'],
  },
  {
    title: 'Conformite',
    links: ['Qualiopi', 'Audit qualite', 'Emargement QR', 'Rapports'],
  },
  {
    title: 'Support',
    links: ['Documentation', 'Contact', 'FAQ', 'Mentions legales'],
  },
];

const socials = [
  { icon: faLinkedinIn, label: 'LinkedIn', color: '#0077B5' },
  { icon: faTwitter, label: 'Twitter', color: '#1DA1F2' },
  { icon: faYoutube, label: 'YouTube', color: '#FF0000' },
  { icon: faFacebookF, label: 'Facebook', color: '#1877F2' },
];

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(135,206,250,0.1))' }}
      />
      <motion.div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="flex items-center gap-2.5 mb-4"
              whileHover={{ x: 4 }}
            >
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ background: 'linear-gradient(135deg, #87CEFA, #66BB6A)' }}
              >
                <FontAwesomeIcon icon={faGraduationCap} />
              </motion.div>
              <span className="font-bold text-xl text-gray-800">EduFlow Moodle</span>
            </motion.div>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
              Interface moderne pour la gestion des apprenants, le suivi pedagogique
              et les relations entreprises. Conforme Qualiopi.
            </p>
            <motion.div className="flex gap-3 mt-5">
              {socials.map((s) => (
                <motion.button
                  key={s.label}
                  type="button"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md border-0 cursor-pointer"
                  style={{ background: s.color }}
                  whileHover={{ y: -4, scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FontAwesomeIcon icon={s.icon as IconProp} />
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
          {footerLinks.map((col, ci) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
            >
              <h4 className="font-bold text-gray-800 mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <motion.li key={link} whileHover={{ x: 4 }}>
                    <button
                      type="button"
                      className="text-sm text-gray-500 hover:text-[#66BB6A] transition-colors inline-block bg-transparent border-0 cursor-pointer p-0"
                    >
                      {link}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>2026 EduFlow Moodle. Tous droits reserves.</p>
          <motion.div className="flex flex-wrap gap-4 justify-center">
            {['Politique de confidentialite', 'CGU', 'Cookies', 'Accessibilite'].map((l) => (
              <motion.button
                key={l}
                type="button"
                className="hover:text-[#87CEFA] transition-colors bg-transparent border-0 cursor-pointer text-xs text-gray-400"
                whileHover={{ y: -2 }}
              >
                {l}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
