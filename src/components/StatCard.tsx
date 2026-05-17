import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faCheckCircle,
  faPlayCircle,
  faFileContract,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const iconMap: Record<string, IconDefinition> = {
  users: faUsers,
  check: faCheckCircle,
  play: faPlayCircle,
  file: faFileContract,
};

type StatCardProps = {
  label: string;
  value: string;
  trend: string;
  icon: string;
  index: number;
};

export function StatCard({ label, value, trend, icon, index }: StatCardProps) {
  const isPositive = trend.startsWith('+');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-lg border border-white/60 group cursor-default"
    >
      <motion.div
        className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-20"
        style={{ background: 'linear-gradient(135deg, #87CEFA, #66BB6A)' }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: 'linear-gradient(135deg, #87CEFA, #66BB6A)' }}
        whileHover={{ rotate: 12 }}
      >
        <FontAwesomeIcon icon={iconMap[icon]} className="text-white text-lg" />
      </motion.div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
      <span
        className={`inline-block mt-2 text-xs font-semibold px-2 py-1 rounded-full ${
          isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}
      >
        {trend}
      </span>
    </motion.div>
  );
}
