import React from 'react';
import { Coins, Shield, Users, Lightbulb } from 'lucide-react';
import { motion } from '../utils/motion';

const FeatureCard = ({ 
  icon, 
  title, 
  description,
  delay = 0
}: { 
  icon: React.ReactNode, 
  title: string, 
  description: string,
  delay?: number
}) => {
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
      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-orange-100 dark:border-gray-700"
    >
      <div className="flex items-center mb-4">
        <div className="p-2 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg text-white">
          {icon}
        </div>
        <h3 className="ml-4 text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-20 bg-gradient-to-br from-orange-50 to-white dark:from-gray-900 dark:to-orange-900">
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
            Platform <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">Features</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Peer2Play offers a comprehensive suite of features designed to revolutionize the gaming experience for everyone in the ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <FeatureCard
            icon={<Coins className="h-6 w-6" />}
            title="Token Rewards"
            description="Earn P2P tokens through gameplay, content creation, and community participation. Tokens can be staked, traded, or used for in-game purchases."
            delay={0.2}
          />
          <FeatureCard
            icon={<Shield className="h-6 w-6" />}
            title="Asset Ownership"
            description="All in-game assets are tokenized as NFTs, giving players true ownership and the ability to trade or sell their items across games."
            delay={0.3}
          />
          <FeatureCard
            icon={<Users className="h-6 w-6" />}
            title="Community Governance"
            description="Token holders can vote on platform updates, feature prioritization, and resource allocation, creating a truly decentralized ecosystem."
            delay={0.4}
          />
          <FeatureCard
            icon={<Lightbulb className="h-6 w-6" />}
            title="Cross-Game Compatibility"
            description="Use your characters, items, and achievements across multiple games within the Peer2Play ecosystem."
            delay={0.5}
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { delay: 0.8, duration: 0.5 } 
            }
          }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Our platform is continuously evolving with new features and improvements based on community feedback and governance decisions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;