import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  Heart,
  Dumbbell,
  Apple,
  Users,
  Shield,
  FileText,
  MessageCircle,
  Star,
  HelpCircle
} from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Newsletter Section */}
      <div className="border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-3">
              Stay Updated with Your Fitness Journey
            </h3>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Get the latest workout tips, nutrition advice, and exclusive offers delivered to your inbox.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                myFitClock
              </h3>
              <p className="text-slate-300 mt-3 leading-relaxed">
                Your ultimate fitness companion. Transform your body, mind, and lifestyle with personalized workouts and nutrition plans.
              </p>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              {[
                { icon: Facebook, color: "hover:text-blue-500" },
                { icon: Instagram, color: "hover:text-pink-500" },
                { icon: Twitter, color: "hover:text-blue-400" },
                { icon: Youtube, color: "hover:text-red-500" },
                { icon: Linkedin, color: "hover:text-blue-600" }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`p-3 bg-slate-800/50 rounded-lg ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Section */}
          <div>
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Dumbbell className="w-5 h-5 mr-2 text-blue-400" />
              Services
            </h4>
            <ul className="space-y-3">
              {[
                { icon: Apple, text: "Nutrition Plans", href: "/nutrition" },
                { icon: Dumbbell, text: "Workout Programs", href: "/workouts" },
                { icon: Users, text: "Personal Training", href: "#" },
                { icon: Heart, text: "Health Tracking", href: "#" }
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="flex items-center text-slate-300 hover:text-blue-400 transition-colors duration-300 group"
                  >
                    <item.icon className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-400" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {item.text}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Users className="w-5 h-5 mr-2 text-purple-400" />
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { icon: Users, text: "About Us", href: "/about" },
                { icon: Star, text: "Success Stories", href: "#" },
                { icon: Shield, text: "Privacy Policy", href: "#" },
                { icon: FileText, text: "Terms of Service", href: "#" }
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="flex items-center text-slate-300 hover:text-purple-400 transition-colors duration-300 group"
                  >
                    <item.icon className="w-4 h-4 mr-3 text-slate-400 group-hover:text-purple-400" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {item.text}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <HelpCircle className="w-5 h-5 mr-2 text-green-400" />
              Support
            </h4>
            <ul className="space-y-3 mb-6">
              {[
                { icon: HelpCircle, text: "Help Center", href: "#" },
                { icon: MessageCircle, text: "Contact Us", href: "#" },
                { icon: Star, text: "Reviews", href: "#" },
                { icon: Mail, text: "Feedback", href: "#" }
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="flex items-center text-slate-300 hover:text-green-400 transition-colors duration-300 group"
                  >
                    <item.icon className="w-4 h-4 mr-3 text-slate-400 group-hover:text-green-400" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {item.text}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center text-slate-300">
                <Mail className="w-4 h-4 mr-3 text-blue-400" />
                <span>hello@myfitclock.com</span>
              </div>
              <div className="flex items-center text-slate-300">
                <Phone className="w-4 h-4 mr-3 text-green-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start text-slate-300">
                <MapPin className="w-4 h-4 mr-3 text-red-400 mt-0.5" />
                <span>123 Fitness Street<br />Health City, HC 12345</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      {/* Bottom Bar */}
      <div className="border-t border-slate-700/50 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-slate-400 text-sm mb-4 md:mb-0">
              <span>© 2024 myFitClock. Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
              <span>for your fitness journey.</span>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;