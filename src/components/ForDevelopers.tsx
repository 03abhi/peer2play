import React from 'react';
import { Code, BarChart3, Wallet } from 'lucide-react';
import SectionCard from './ui/SectionCard';
import Button from './ui/Button';
import { motion } from '../utils/motion';

const ForDevelopers = () => {
  return (
    <section id="developers" className="py-20 bg-gradient-to-br from-yellow-50 to-white dark:from-gray-900 dark:to-yellow-900">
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
            For <span className="text-yellow-600 dark:text-yellow-400">Developers</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Launch and monetize your games on our decentralized platform with direct access to your audience and true ownership of your creations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SectionCard 
            icon={<Code className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />}
            title="Easy Integration"
            description="Simple SDKs and APIs to integrate your games into our blockchain ecosystem without deep crypto knowledge."
            delay={0.2}
            variant="yellow"
          />
          <SectionCard 
            icon={<BarChart3 className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />}
            title="Analytics Dashboard"
            description="Real-time insights into player engagement, revenue streams, and community growth to optimize your game."
            delay={0.4}
            variant="yellow"
          />
          <SectionCard 
            icon={<Wallet className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />}
            title="Direct Monetization"
            description="No middlemen. Collect 95% of revenue directly to your wallet through game sales, in-game purchases, and subscriptions."
            delay={0.6}
            variant="yellow"
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.5 } }
          }}
          className="mt-12 text-center"
        >
          <Button variant="secondary" onClick={() => window.open('#', '_blank')}>
            Developer Documentation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ForDevelopers;