import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-300 pt-20 pb-10 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          
          <div>
            <h3 className="text-white text-2xl font-bold mb-6">David The Decorator</h3>
            <p className="mb-8 text-lg leading-relaxed">
              Premium painting and decorating services in Glasgow. We pride ourselves on flawless finishes, reliable service, and transforming homes.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="bg-brand-800 text-white px-4 py-2 rounded-lg text-sm font-bold tracking-wide">Fully Qualified</div>
              <div className="bg-brand-800 text-white px-4 py-2 rounded-lg text-sm font-bold tracking-wide">Fully Insured</div>
            </div>
          </div>

          <div>
            <h3 className="text-white text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-lg">
              <li><Link href="#services" className="hover:text-accent-400 transition-colors">Our Services</Link></li>
              <li><Link href="#portfolio" className="hover:text-accent-400 transition-colors">Portfolio</Link></li>
              <li><Link href="#estimator" className="hover:text-accent-400 transition-colors">Get a Quote</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xl font-bold mb-6">Contact Us</h3>
            <ul className="space-y-5 text-lg">
              <li className="flex items-start gap-4">
                <MapPin className="text-accent-500 shrink-0 mt-1" size={24} />
                <span>Glasgow, United Kingdom</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-accent-500 shrink-0" size={24} />
                <a href="tel:+447542035841" className="hover:text-accent-400 transition-colors font-bold text-white">07542 035841</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-accent-500 shrink-0" size={24} />
                <a href="mailto:davidthedecorator@yahoo.com" className="hover:text-accent-400 transition-colors break-all">davidthedecorator@yahoo.com</a>
              </li>
              <li className="flex items-start gap-4 pt-2 border-t border-brand-800 mt-4">
                <Clock className="text-accent-500 shrink-0 mt-1" size={24} />
                <span>Mon-Sat: 8am - 6pm<br/>Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} David The Decorator. All rights reserved.</p>
          <div className="pb-20 md:pb-0 text-brand-400">
            Designed for tradesmen who value quality.
          </div>
        </div>
      </div>
    </footer>
  );
}
