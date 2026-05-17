import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faPenNib, faHandshake } from '@fortawesome/free-solid-svg-icons';
import { enterprises } from '../data/mockData';

export function EnterprisePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-lg border border-white/60 h-full"
    >
      <motion.div className="flex items-center gap-3 mb-5">
        <motion.div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: 'linear-gradient(135deg, #FFD700, #66BB6A)' }}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <FontAwesomeIcon icon={faHandshake} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-bold text-gray-800">Relations entreprises</h3>
          <p className="text-sm text-gray-500">Contrats alternance et signature electronique</p>
        </motion.div>
      </motion.div>
      <motion.div className="space-y-3">
        {enterprises.map((e, i) => (
          <motion.div
            key={e.name}
            className="p-4 rounded-xl border border-gray-100 hover:border-green-200 transition-all"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02, boxShadow: '0 8px 20px rgba(102,187,106,0.15)' }}
          >
            <motion.div className="flex items-start justify-between gap-2">
              <motion.div className="flex items-center gap-3 min-w-0">
                <motion.div
                  className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0"
                  whileHover={{ backgroundColor: '#87CEFA33' }}
                >
                  <FontAwesomeIcon icon={faBuilding} className="text-gray-500" />
                </motion.div>
                <motion.div className="min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{e.name}</p>
                  <p className="text-xs text-gray-500">{e.apprentices} alternants</p>
                </motion.div>
              </motion.div>
              <motion.span
                className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                  e.contract === 'Signe'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
                animate={e.contract === 'En attente' ? { opacity: [1, 0.5, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {e.contract}
              </motion.span>
            </motion.div>
            <motion.div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
              <span className="text-xs text-gray-500">{e.opco}</span>
              <motion.span
                className="flex items-center gap-1 text-xs font-medium text-[#66BB6A]"
                whileHover={{ x: 3 }}
              >
                <FontAwesomeIcon icon={faPenNib} className="text-[10px]" />
                Signature e-doc
              </motion.span>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
