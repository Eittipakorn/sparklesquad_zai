"use client";

import { Sparkles, Mail, Phone, MapPin, Instagram, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Sparkle Squad</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Making your place spotless so you can focus on what actually matters.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#how-it-works" className="text-slate-400 hover:text-sky-400 transition-colors text-sm">How It Works</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors text-sm">Services</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors text-sm">Pricing</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors text-sm">FAQs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Mail className="w-4 h-4 text-sky-400" />
                hey@sparklesquad.com
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Phone className="w-4 h-4 text-sky-400" />
                1-800-SPARKLE
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-sky-400" />
                Serving major cities nationwide
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Stay In The Loop</h4>
            <p className="text-slate-400 text-sm mb-4">
              Get cleaning tips, deals, and memes. Mostly memes.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="your@email.com"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Button className="bg-gradient-to-r from-sky-400 to-teal-400 hover:from-sky-500 hover:to-teal-500">
                Join
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 Sparkle Squad. All rights reserved. ✨
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors text-sm">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
