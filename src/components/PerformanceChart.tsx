import { motion } from 'framer-motion';
import { chartData } from '../data/mockData';

const W = 100;
const H = 50;
const pad = 4;

function toPoints(values: number[], max: number) {
  const step = (W - pad * 2) / (values.length - 1);
  return values
    .map((v, i) => {
      const x = pad + i * step;
      const y = H - pad - ((v / max) * (H - pad * 2));
      return `${x},${y}`;
    })
    .join(' ');
}

export function PerformanceChart() {
  const maxPresence = 100;
  const maxQuiz = 100;
  const presencePts = toPoints(chartData.presence, maxPresence);
  const quizPts = toPoints(chartData.quizCompletion, maxQuiz);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-lg border border-white/60 h-full"
    >
      <motion.div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-lg font-bold text-gray-800">Performance mensuelle</h3>
        <motion.div
          className="flex gap-4 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#66BB6A]" />
            Presence
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#87CEFA]" />
            Quiz completes
          </span>
        </motion.div>
      </motion.div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-40 sm:h-48" preserveAspectRatio="none">
        {[0, 25, 50, 75, 100].map((g) => (
          <line
            key={g}
            x1={pad}
            y1={H - pad - (g / 100) * (H - pad * 2)}
            x2={W - pad}
            y2={H - pad - (g / 100) * (H - pad * 2)}
            stroke="#e5e7eb"
            strokeWidth="0.3"
          />
        ))}
        <motion.polyline
          fill="none"
          stroke="#66BB6A"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={presencePts}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <motion.polyline
          fill="none"
          stroke="#87CEFA"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={quizPts}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
        />
        {chartData.presence.map((v, i) => {
          const step = (W - pad * 2) / (chartData.presence.length - 1);
          const x = pad + i * step;
          const y = H - pad - (v / maxPresence) * (H - pad * 2);
          return (
            <motion.circle
              key={`p-${i}`}
              cx={x}
              cy={y}
              r="1.2"
              fill="#66BB6A"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.08 }}
            />
          );
        })}
      </svg>
      <motion.div
        className="flex justify-between mt-2 text-xs text-gray-400 px-1"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        {chartData.months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </motion.div>
    </motion.div>
  );
}
