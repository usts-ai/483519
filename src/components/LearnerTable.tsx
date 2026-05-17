import { motion } from 'framer-motion';
import { learners } from '../data/mockData';

const statusColors: Record<string, string> = {
  Actif: 'bg-green-100 text-green-700',
  'En attente': 'bg-yellow-100 text-yellow-700',
  'Absent justifie': 'bg-blue-100 text-blue-700',
  Termine: 'bg-purple-100 text-purple-700',
};

export function LearnerTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-white/90 backdrop-blur-md shadow-lg border border-white/60 overflow-hidden"
    >
      <motion.div
        className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100"
        style={{ background: 'linear-gradient(90deg, rgba(135,206,250,0.15), rgba(102,187,106,0.15))' }}
      >
        <motion.div>
          <h3 className="text-lg font-bold text-gray-800">Gestion des apprenants</h3>
          <p className="text-sm text-gray-500">Emargement, absences et notes</p>
        </motion.div>
        <motion.span
          className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
          style={{ background: 'linear-gradient(90deg, #87CEFA, #66BB6A)' }}
          whileHover={{ scale: 1.05 }}
        >
          QR Code actif
        </motion.span>
      </motion.div>
      <motion.div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-100">
              <th className="px-5 py-3 font-semibold">Apprenant</th>
              <th className="px-3 py-3 font-semibold">Formation</th>
              <th className="px-3 py-3 font-semibold">Statut</th>
              <th className="px-3 py-3 font-semibold">Presence</th>
              <th className="px-5 py-3 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {learners.map((l, i) => (
              <motion.tr
                key={l.name}
                className="border-b border-gray-50 hover:bg-sky-50/50 transition-colors cursor-default"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ backgroundColor: 'rgba(135, 206, 250, 0.08)' }}
              >
                <td className="px-5 py-3.5">
                  <motion.div className="flex items-center gap-3">
                    <motion.div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ background: 'linear-gradient(135deg, #87CEFA, #66BB6A)' }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {l.name.split(' ').map((n) => n[0]).join('')}
                    </motion.div>
                    <span className="font-medium text-gray-800">{l.name}</span>
                  </motion.div>
                </td>
                <td className="px-3 py-3.5 text-gray-600">{l.formation}</td>
                <td className="px-3 py-3.5">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[l.status] || 'bg-gray-100 text-gray-600'}`}>
                    {l.status}
                  </span>
                </td>
                <td className="px-3 py-3.5">
                  <motion.div className="flex items-center gap-2">
                    <motion.div className="h-1.5 rounded-full bg-gray-100 flex-1 max-w-[80px]">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #66BB6A, #87CEFA)' }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.presence}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                      />
                    </motion.div>
                    <span className="text-gray-600 text-xs">{l.presence}%</span>
                  </motion.div>
                </td>
                <td className="px-5 py-3.5 font-semibold text-gray-800">
                  {l.note !== null ? `${l.note}/20` : '—'}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}
