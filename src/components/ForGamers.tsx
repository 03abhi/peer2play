import React from 'react';
import * as LucideReact from 'lucide-react';
import SectionCard from './ui/SectionCard';
import { motion } from '../utils/motion';

const ForGamers = () => {
  return (
    <section id="gamers" className="py-20 bg-gradient-to-br from-yellow-50 to-white dark:from-gray-900 dark:to-yellow-900">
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
            For <span className="text-yellow-600 dark:text-yellow-400">Gamers</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Experience a new era of gaming where you truly own your assets, earn rewards, and have a voice in the community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SectionCard 
            icon={<LucideReact.Gamepad className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />}
            title="Play & Earn"
            description="Play your favorite games and earn token rewards based on your skill and participation. All earnings are securely stored in your personal wallet."
            delay={0.2}
            variant="yellow"
          />
          <SectionCard 
            icon={<LucideReact.Trophy className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />}
            title="True Ownership"
            description="Own your in-game items as NFTs that can be traded, sold, or used across multiple games in the Peer2Play ecosystem."
            delay={0.4}
            variant="yellow"
          />
          <SectionCard 
            icon={<LucideReact.Users className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />}
            title="Connect & Compete"
            description="Join tournaments, form guilds, and connect with players globally in a decentralized social gaming environment."
            delay={0.6}
            variant="yellow"
          />
        </div>

        <div className="mt-12 text-center">
          <motion.a 
            href="#"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.5 } }
            }}
            className="inline-flex items-center text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300 transition-colors"
          >
            <span className="mr-2">Explore games</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default ForGamers;