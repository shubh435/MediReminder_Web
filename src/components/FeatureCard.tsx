import { ReactNode } from 'react';
import { motion } from 'framer-motion';

type Props = {
  title: string;
  desc: string;
  icon: ReactNode;
};

export default function FeatureCard({ title, desc, icon }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="bg-white card-shadow rounded-2xl p-5 flex gap-3"
    >
      <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-primaryStart">
        {icon}
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-slate-600">{desc}</p>
      </div>
    </motion.div>
  );
}
