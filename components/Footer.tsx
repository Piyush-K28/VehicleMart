
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          <div>
            <h3 className="text-white text-2xl font-bold mb-4">CAVALO</h3>
            <p className="text-sm mb-4">
              Your trusted partner for buying and selling quality pre-owned vehicles. 
              We make vehicle transactions simple, safe, and transparent.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-yellow-500 transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-500 transition">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-500 transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-500 transition">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

         
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-500 transition">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Buy Vehicle</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Sell Vehicle</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Financing</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Insurance</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Career</a></li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-500 transition">Help Center</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Refund Policy</a></li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-yellow-500 flex-shrink-0 mt-0.5" />
                <span>123 Business Park, Mumbai, Maharashtra 400001</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-yellow-500 flex-shrink-0" />
                <span>+91 1800-123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-yellow-500 flex-shrink-0" />
                <span>support@cavalo.in</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-white font-semibold mb-2 text-sm">Newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 rounded-l-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-yellow-500 flex-1"
                />
                <button className="px-4 py-2 bg-yellow-500 text-white rounded-r-lg hover:bg-yellow-600 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

       
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>© 2024 Cavalo. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-orange-500 transition">Sitemap</a>
              <a href="#" className="hover:text-orange-500 transition">Disclaimer</a>
              <a href="#" className="hover:text-orange-500 transition">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}