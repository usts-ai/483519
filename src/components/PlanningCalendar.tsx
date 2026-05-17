import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faDoorOpen, faUserTie } from '@fortawesome/free-solid-svg-icons';
import { planningEvents } from '../data/mockData';

export function PlanningCalendar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-lg border border-white/60 h-full"
    >
      <motion.div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-bold text-gray-800">Planning pedagogique</h3>
          <p className="text-sm text-gray-500">Multi-vues et audit Qualiopi</p>
        </motion.div>
        <motion.div
          className="flex gap-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {['Jour', 'Semaine', 'Mois'].map((v, i) => (
            <motion.button
              key={v}
              type="button"
              className={`text-xs px-3 py-1.5 rounded-lg font-medium ${
                i === 1
                  ? 'text-white shadow-md'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
              style={i === 1 ? { background: 'linear-gradient(90deg, #87CEFA, #66BB6A)' } : undefined}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {v}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
      <motion.div className="space-y-3">
        {planningEvents.map((ev, i) => (
          <motion.div
            key={`${ev.day}-${ev.time}-${ev.course}`}
            className="flex gap-3 p-3 rounded-xl border border-gray-100 hover:border-sky-200 transition-colors group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4, boxShadow: '0 8px 24px rgba(135,206,250,0.2)' }}
          >
            <motion.div
              className="shrink-0 w-14 text-center py-2 rounded-xl"
              style={{ background: 'linear-gradient(135deg, rgba(135,206,250,0.2), rgba(255,215,0,0.2))' }}
            >
              <span className="block text-xs font-bold text-[#66BB6A]">{ev.day}</span>
              <span className="block text-sm font-bold text-gray-800">{ev.time}</span>
            </motion.div>
            <motion.div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 truncate group-hover:text-[#0077cc] transition-colors">
                {ev.course}
              </p>
              <motion.div className="flex flex-wrap gap-3 mt-1.5 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faDoorOpen} className="text-[#87CEFA]" />
                  {ev.room}
                </span>
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faUserTie} className="text-[#66BB6A]" />
                  {ev.trainer}
                </span>
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faClock} className="text-[#FFD700]" />
                  2h
                </span>
              </motion.div>
            </motion.div>
            <motion.span
              className="shrink-0 self-center text-[10px] font-bold px-2 py-1 rounded-full bg-green-50 text-green-600"
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Reserve
            </motion.span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
