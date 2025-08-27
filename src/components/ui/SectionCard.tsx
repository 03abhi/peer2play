import React from 'react';
import { motion } from '../../utils/motion';

type SectionCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
  variant?: 'yellow' | 'blue' | 'indigo';
};

const SectionCard: React.FC<SectionCardProps> = ({
  icon,
  title,
  description,
  delay = 0,
  variant = 'yellow'
}) => {
  const getGradientColors = () => {
    switch (variant) {
      case 'blue':
        return 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/30';
      case 'indigo':
        return 'from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/30';
      default:
        return 'from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/30';
    }
  };

  const getBorderColor = () => {
    switch (variant) {
      case 'blue':
        return 'border-blue-200 dark:border-blue-800/50';
      case 'indigo':
        return 'border-indigo-200 dark:border-indigo-800/50';
      default:
        return 'border-yellow-200 dark:border-yellow-800/50';
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { 
          opacity: 1, 
          y: 0, 
          transition: { delay, duration: 0.5 } 
        }
      }}
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${getGradientColors()} p-6 border ${getBorderColor()} transition-all duration-300 hover:shadow-lg`}
    >
      <div className="relative z-10">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300">{description}</p>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-24 h-24 -mt-8 -mr-8 opacity-20 bg-gradient-to-br from-white to-transparent dark:from-gray-700 dark:to-transparent rounded-full"></div>
    </motion.div>
  );
};

export default SectionCard;