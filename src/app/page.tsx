"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hero } from "@/components/landing/Hero";
import { PainPoints } from "@/components/landing/PainPoints";
import { Services } from "@/components/landing/Services";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import { BookingModal } from "@/components/booking/BookingModal";
import { AuthModal } from "@/components/auth/AuthModal";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { Button } from "@/components/ui/button";
import { Sparkles, Menu, X, User } from "lucide-react";

export default function Home() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const hasHydrated = useRef(false);

  // Hydrate user from localStorage after mount
  useEffect(() => {
    if (hasHydrated.current) return;
    hasHydrated.current = true;
    
    const savedUser = localStorage.getItem("sparkleUser");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        // Use queueMicrotask to defer setState outside the effect
        queueMicrotask(() => {
          setUser(parsed);
        });
      } catch {
        // Invalid JSON, ignore
      }
    }
  }, []);

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser(userData);
    localStorage.setItem("sparkleUser", JSON.stringify(userData));
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setShowDashboard(false);
    localStorage.removeItem("sparkleUser");
  };

  const handleBookNow = () => {
    if (!user) {
      setShowAuthModal(true);
    } else {
      setShowBookingModal(true);
    }
  };

  // If user is logged in and wants to see dashboard
  if (showDashboard && user) {
    return (
      <div className="relative">
        <Button
          onClick={() => setShowDashboard(false)}
          variant="outline"
          className="fixed top-4 left-4 z-50 gap-2"
        >
          ← Back to Home
        </Button>
        <Dashboard user={user} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Sparkle Squad</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-slate-600 hover:text-sky-500 transition-colors">
              How It Works
            </a>
            <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="text-slate-600 hover:text-sky-500 transition-colors">
              Services
            </button>
            <button onClick={() => document.getElementById("testimonials")?.scrollIntoView({ behavior: "smooth" })} className="text-slate-600 hover:text-sky-500 transition-colors">
              Reviews
            </button>
            <button onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })} className="text-slate-600 hover:text-sky-500 transition-colors">
              FAQ
            </button>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setShowDashboard(true)}
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  Dashboard
                </Button>
                <Button
                  onClick={() => setShowBookingModal(true)}
                  className="bg-gradient-to-r from-sky-400 to-teal-400"
                >
                  Book Now
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => setShowAuthModal(true)}>
                  Sign In
                </Button>
                <Button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-gradient-to-r from-sky-400 to-teal-400"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
            >
              <div className="px-4 py-4 space-y-4">
                <button onClick={() => { document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" }); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-600">
                  How It Works
                </button>
                <button onClick={() => { document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-600">
                  Services
                </button>
                <button onClick={() => { document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" }); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-600">
                  FAQ
                </button>
                <hr className="border-slate-200 dark:border-slate-700" />
                {user ? (
                  <>
                    <Button variant="ghost" onClick={() => { setShowDashboard(true); setIsMobileMenuOpen(false); }} className="w-full justify-start gap-2">
                      <User className="w-4 h-4" />
                      Dashboard
                    </Button>
                    <Button onClick={() => { setShowBookingModal(true); setIsMobileMenuOpen(false); }} className="w-full bg-gradient-to-r from-sky-400 to-teal-400">
                      Book Now
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => { setShowAuthModal(true); setIsMobileMenuOpen(false); }} className="w-full bg-gradient-to-r from-sky-400 to-teal-400">
                    Get Started
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <main className="pt-16">
        <Hero onBookNow={handleBookNow} />
        <PainPoints />
        <div id="services">
          <Services onBookNow={handleBookNow} />
        </div>
        <HowItWorks />
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="faq">
          <FAQ />
        </div>
        <Footer />
      </main>

      {/* Modals */}
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        isLoggedIn={!!user}
        onLoginClick={() => {
          setShowBookingModal(false);
          setShowAuthModal(true);
        }}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
      />

      {/* Floating CTA (visible after scrolling) */}
      <FloatingCTA onBookNow={handleBookNow} />
    </div>
  );
}

// Floating CTA component
function FloatingCTA({ onBookNow }: { onBookNow: () => void }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
        >
          <Button
            size="lg"
            onClick={onBookNow}
            className="bg-gradient-to-r from-sky-400 to-teal-400 shadow-xl hover:shadow-2xl rounded-full px-8"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Book Your Clean Now
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
