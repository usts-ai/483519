import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { courses } from '../data/mockData';

export function CourseLibrary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-lg border border-white/60"
    >
      <motion.div className="mb-5">
        <h3 className="text-lg font-bold text-gray-800">Bibliotheque de cours</h3>
        <p className="text-sm text-gray-500">Streaming et quiz d evaluation</p>
      </motion.div>
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c, i) => (
          <motion.article
            key={c.title}
            className="relative rounded-xl overflow-hidden group cursor-default"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ y: -8 }}
          >
            <motion.div className="relative aspect-video overflow-hidden">
              <motion.img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <motion.div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white"
                  style={{ background: 'linear-gradient(135deg, #87CEFA, #66BB6A)' }}
                  whileHover={{ scale: 1.15 }}
                >
                  <FontAwesomeIcon icon={faPlay} />
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div className="p-3 bg-white">
              <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">{c.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{c.duration}</p>
              <motion.div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #FFD700, #66BB6A)' }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${c.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                />
              </motion.div>
              <p className="text-xs text-right text-gray-400 mt-1">{c.progress}% complete</p>
            </motion.div>
          </motion.article>
        ))}
      </motion.div>
    </motion.div>
  );
}
