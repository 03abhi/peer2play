import React from 'react';
import { VideoIcon, TrendingUp, Globe } from 'lucide-react';
import SectionCard from './ui/SectionCard';
import { motion } from '../utils/motion';

const ForInfluencers = () => {
  return (
    <section id="influencers" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            For <span className="text-indigo-600 dark:text-indigo-400">Influencers</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Host tournaments, grow your community, and monetize your content in new ways with direct fan engagement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SectionCard 
            icon={<VideoIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />}
            title="Exclusive Content"
            description="Create token-gated content exclusively for your most dedicated fans and earn directly from your creative work."
            delay={0.2}
            variant="indigo"
          />
          <SectionCard 
            icon={<TrendingUp className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />}
            title="Tournament Hosting"
            description="Host tournaments with prize pools, custom rules, and automated payouts to participants based on performance."
            delay={0.4}
            variant="indigo"
          />
          <SectionCard 
            icon={<Globe className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />}
            title="Community Building"
            description="Create and nurture your own gaming community with built-in tools for engagement, moderation, and rewards."
            delay={0.6}
            variant="indigo"
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { 
              opacity: 1, 
              scale: 1, 
              transition: { delay: 0.6, duration: 0.5 } 
            }
          }}
          className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Grow Your Audience?</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Join our creator program and get early access to exclusive features, dedicated support, and partnership opportunities.
          </p>
          <button 
            className="bg-white text-indigo-700 hover:bg-gray-100 font-semibold py-2 px-6 rounded-full transition-colors shadow-md hover:shadow-lg"
            onClick={() => window.open('#', '_blank')}
          >
            Apply Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ForInfluencers;