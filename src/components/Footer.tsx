import React from 'react';
import { Mail, Gamepad2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-orange-900 to-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and tagline */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center">
              <Gamepad2 className="h-8 w-8 text-orange-500" />
              <span className="ml-2 text-xl font-bold text-white">Peer2Play</span>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              The decentralized social gaming platform where players, developers, and influencers thrive together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-white">Platform</h3>
            <ul className="space-y-2">
              <li>
                <a href="#gamers" className="text-gray-400 hover:text-orange-400 transition-colors">For Gamers</a>
              </li>
              <li>
                <a href="#developers" className="text-gray-400 hover:text-orange-400 transition-colors">For Developers</a>
              </li>
              <li>
                <a href="#influencers" className="text-gray-400 hover:text-orange-400 transition-colors">For Influencers</a>
              </li>
              <li>
                <a href="#features" className="text-gray-400 hover:text-orange-400 transition-colors">Features</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Documentation</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">API Reference</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Community Forum</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Token Economics</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-white">Connect</h3>
            <div className="flex space-x-4">
              <a 
                href="https://discord.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-400 transition-colors"
                aria-label="Discord"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3847-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                </svg>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-400 transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a 
                href="https://t.me" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-400 transition-colors"
                aria-label="Telegram"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 11.944 0Zm.193 15.17c-.14.108-.355.165-.624.165-.31 0-1.092-.09-1.92-.46-1.03-.46-1.92-1.14-2.64-2.03-.87-1.06-1.5-2.1-1.87-2.76-.51-.9-.82-1.64-.82-1.78 0-.25.077-.48.25-.7.16-.22.385-.33.644-.33.157 0 .25.012.356.03l.02.01c.23.07.39.12.52.56.46 1.46.95 2.69 1.46 3.7.16.31.28.17.38.06.1-.12.15-.17.24-.35.079-.16.13-.31.135-.43 0-.13-.02-.27-.25-.42l-.22-.14c-.6-.4-.98-1.01-.98-1.45 0-.56.35-.89.7-1.24.45-.45 1.09-.93 1.86-1.48.74-.54 1.52-1.05 1.85-1.23.7-.4 1.22-.61 1.74-.61.156 0 .33.02.38.37.02.17-.03 1.3-.03 1.49 0 .17-.194.35-.57.44-.38.09-.87.19-1.27.28-1 .19-2.2.44-2.34.9-.02.09-.01.18.005.28.02.1.04.2.02.3-.035.23.075.44.285.57.19.12.46.18.75.18.507 0 1.336-.37 1.795-.55l.01-.01c.79-.31 1.56-.66 2.32-1.01.75-.35 1.5-.7 2.25-1.01.19-.07.38-.16.58-.16.336 0 .576.24.733.48.09.13.176.31.176.52 0 .17-.03.45-.43.86-.1.1-.26.26-.5.47-.48.46-1.05 1-1.69 1.58-1.36 1.28-2.54 2.37-2.91 2.86-.02.02-.14.16-.25.35-.11.19-.2.37-.2.54 0 .29.3.55.75.55.43 0 .8-.18 1.2-.37.25-.12.5-.24.76-.37.03-.01.45-.22.53-.26 1.96-1.13 3.04-2.07 3.75-2.77l.03-.03c.17-.17.48-.47.48-.83 0-.37-.28-.6-.66-.6-.22 0-.43.08-.66.19-1.17.57-4.15 2.1-5.33 2.63-.3.14-.66.26-1 .26s-.68-.11-.92-.3c-.23-.19-.38-.46-.38-.78 0-.32.15-.61.39-.82l.05-.04c.05-.05.11-.09.16-.13z" />
                </svg>
              </a>
            </div>
            <div className="mt-4">
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-gray-400" />
                <a 
                  href="mailto:contact@peer2play.io" 
                  className="text-gray-400 hover:text-orange-400 transition-colors"
                >
                  contact@peer2play.io
                </a>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Subscribe to our newsletter
              </p>
              <form className="mt-2 flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-orange-500 w-full"
                />
                <button 
                  type="submit" 
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-r-md transition-colors shadow-md hover:shadow-lg"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <hr className="mt-12 border-gray-800" />
        
        <div className="mt-8 pt-4 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Peer2Play. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;