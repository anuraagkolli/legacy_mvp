import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-4">Legacy Sports Park</h3>
            <p className="text-sm mb-4">
              Lafayette's premier sports complex offering elite youth sports programs with professional coaching.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gold rounded-full flex items-center justify-center hover:bg-gold-dark transition-colors">
                <Facebook size={20} className="text-primary" />
              </a>
              <a href="#" className="w-10 h-10 bg-gold rounded-full flex items-center justify-center hover:bg-gold-dark transition-colors">
                <Instagram size={20} className="text-primary" />
              </a>
              <a href="#" className="w-10 h-10 bg-gold rounded-full flex items-center justify-center hover:bg-gold-dark transition-colors">
                <Twitter size={20} className="text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Sports Programs</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Littles Programs</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Tournaments</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Training</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Camps & Clinics</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li>Legacy Sports Park</li>
              <li>Lafayette, IN</li>
              <li>Phone: (555) 123-4567</li>
              <li>Email: info@legacysportspark.com</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-gold mb-4">Stay Updated</h4>
            <p className="text-sm mb-3">Get the latest news and exclusive offers</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="bg-gold hover:bg-gold-dark text-primary font-bold">
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2025 Legacy Sports Park. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
