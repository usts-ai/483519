import { motion } from 'framer-motion';
import { learnerStatuses } from '../data/mockData';

const total = learnerStatuses.reduce((s, st) => s + st.count, 0);

export function AttendanceChart() {
  let cumulative = 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-lg border border-white/60 h-full"
    >
      <h3 className="text-lg font-bold text-gray-800 mb-4">Repartition des statuts</h3>
      <motion.div
        className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto"
        initial={{ rotate: -90 }}
        whileInView={{ rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: 'spring' }}
      >
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          {learnerStatuses.map((st, i) => {
            const pct = (st.count / total) * 100;
            const offset = cumulative;
            cumulative += pct;
            return (
              <motion.circle
                key={st.id}
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                stroke={st.color}
                strokeWidth="3.2"
                strokeDasharray={`${pct} ${100 - pct}`}
                strokeDashoffset={-offset}
                initial={{ strokeDasharray: '0 100' }}
                whileInView={{ strokeDasharray: `${pct} ${100 - pct}` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12 }}
              />
            );
          })}
        </svg>
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-2xl sm:text-3xl font-bold text-gray-800">{total}</span>
          <span className="text-xs text-gray-500">apprenants</span>
        </motion.div>
      </motion.div>
      <motion.div className="mt-5 space-y-2">
        {learnerStatuses.map((st, i) => (
          <motion.div
            key={st.id}
            className="flex items-center justify-between text-sm"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.08 }}
            whileHover={{ x: 4 }}
          >
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: st.color }} />
              <span className="text-gray-600">{st.label}</span>
            </span>
            <span className="font-semibold text-gray-800">{st.count}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
