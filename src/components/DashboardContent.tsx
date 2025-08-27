import React from 'react';
import { TrendingUp, Users, Gamepad2, Trophy, Star, Clock, Code, VideoIcon, Globe, Bell, Settings } from 'lucide-react';

const StatCard = ({ icon, title, value, change, color }: {
  icon: React.ReactNode;
  title: string;
  value: string;
  change: string;
  color: string;
}) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        <p className={`text-sm mt-1 ${color}`}>{change}</p>
      </div>
      <div className={`p-3 rounded-lg ${color.includes('green') ? 'bg-green-100 dark:bg-green-900/20' : 'bg-blue-100 dark:bg-blue-900/20'}`}>
        {icon}
      </div>
    </div>
  </div>
);

const DashboardContent = ({ activeSection }: { activeSection: string }) => {
  const recentGames = [
    { name: 'Cyber Warriors', players: '1.2K', status: 'Live', time: '2h ago' },
    { name: 'Space Odyssey', players: '856', status: 'Ended', time: '4h ago' },
    { name: 'Dragon Quest', players: '2.1K', status: 'Live', time: '1h ago' },
    { name: 'Pixel Adventure', players: '643', status: 'Scheduled', time: 'In 2h' },
  ];

  const topPlayers = [
    { name: 'Alex Thunder', score: '15,420', rank: 1, avatar: '🏆' },
    { name: 'Sarah Storm', score: '14,890', rank: 2, avatar: '⚡' },
    { name: 'Mike Blaze', score: '14,230', rank: 3, avatar: '🔥' },
    { name: 'Luna Star', score: '13,980', rank: 4, avatar: '⭐' },
  ];

  const renderDashboard = () => (
    <>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-blue-100">Ready to dominate the gaming world today?</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<TrendingUp className="h-6 w-6 text-green-600" />}
          title="Total Earnings"
          value="$2,847"
          change="+12.5% from last month"
          color="text-green-600"
        />
        <StatCard
          icon={<Users className="h-6 w-6 text-blue-600" />}
          title="Active Players"
          value="8,429"
          change="+8.2% from last week"
          color="text-blue-600"
        />
        <StatCard
          icon={<Gamepad2 className="h-6 w-6 text-purple-600" />}
          title="Games Played"
          value="156"
          change="+23 this week"
          color="text-purple-600"
        />
        <StatCard
          icon={<Trophy className="h-6 w-6 text-yellow-600" />}
          title="Tournaments Won"
          value="12"
          change="+3 this month"
          color="text-yellow-600"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Games */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Games</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentGames.map((game, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <Gamepad2 className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{game.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{game.players} players</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    game.status === 'Live' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : game.status === 'Ended'
                      ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}>
                    {game.status}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{game.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Players */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Top Players</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Leaderboard
            </button>
          </div>
          <div className="space-y-3">
            {topPlayers.map((player, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-lg">
                    {player.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{player.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Rank #{player.rank}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">{player.score}</p>
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-3 w-3 mr-1" />
                    <span className="text-xs">Pro</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group">
            <Gamepad2 className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mb-2" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-500">Start Game</span>
          </button>
          <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group">
            <Trophy className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mb-2" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-500">Join Tournament</span>
          </button>
          <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group">
            <Users className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mb-2" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-500">Find Friends</span>
          </button>
          <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group">
            <Clock className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mb-2" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-500">Schedule</span>
          </button>
        </div>
      </div>
    </>
  );

  const renderGames = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-6">
        <Gamepad2 className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Games Library</h1>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Discover and play amazing games in the Peer2Play ecosystem. Earn tokens while having fun!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recentGames.map((game, index) => (
          <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-900 dark:text-white">{game.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{game.players} active players</p>
            <button className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Play Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDevelopers = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-6">
        <Code className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Developer Hub</h1>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Build and monetize your games on our decentralized platform with powerful tools and APIs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">SDK & Tools</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Easy-to-use development kit for blockchain integration
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Download SDK
          </button>
        </div>
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Documentation</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Comprehensive guides and API references
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            View Docs
          </button>
        </div>
      </div>
    </div>
  );

  const renderInfluencers = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-6">
        <VideoIcon className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Influencer Hub</h1>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Host tournaments, create content, and build your gaming community with exclusive tools.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Host Tournament</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Create and manage gaming tournaments with prize pools
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Create Tournament
          </button>
        </div>
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Content Creator</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Monetize your content with token-gated access
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Start Creating
          </button>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-6">
        <Bell className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
      </div>
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">New Tournament Available</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Join the "Cyber Warriors Championship" starting in 2 hours</p>
            </div>
            <span className="text-xs text-blue-600 dark:text-blue-400">2 min ago</span>
          </div>
        </div>
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Reward Earned</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">You earned 50 P2P tokens for completing daily challenges</p>
            </div>
            <span className="text-xs text-green-600 dark:text-green-400">1 hour ago</span>
          </div>
        </div>
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Friend Request</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Alex Thunder wants to be your gaming buddy</p>
            </div>
            <span className="text-xs text-yellow-600 dark:text-yellow-400">3 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-6">
        <Settings className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
      </div>
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">Email Notifications</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Receive updates about tournaments and rewards</p>
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                Enabled
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security to your account</p>
              </div>
              <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                Disabled
              </button>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Gaming Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">Auto-Join Tournaments</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Automatically join tournaments based on your skill level</p>
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                Enabled
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGenericSection = (title: string, icon: React.ReactNode, description: string) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center mb-6">
        {icon}
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
      </div>
      <p className="text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return renderDashboard();
      case 'games':
        return renderGames();
      case 'developers':
        return renderDevelopers();
      case 'influencers':
        return renderInfluencers();
      case 'tournaments':
        return renderGenericSection('Tournaments', <Trophy className="h-8 w-8 text-blue-500 mr-3" />, 'Join exciting tournaments and compete with players worldwide for amazing prizes.');
      case 'profile':
        return renderGenericSection('Profile', <Users className="h-8 w-8 text-blue-500 mr-3" />, 'Manage your profile, view your achievements, and customize your gaming experience.');
      case 'notifications':
        return renderNotifications();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="p-6 space-y-6">
      {renderContent()}
    </div>
  );
};

export default DashboardContent;