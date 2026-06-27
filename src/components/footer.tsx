'use client'

import React, { useState, useCallback } from 'react';
import {
  MapPin,
  Calendar,
  Mail,
  Globe,
  Award,
  BookOpen,
  ChevronRight,
  Send,
  Bookmark
} from 'lucide-react';
import Toast from '@/components/ui/toast';
import type { ToastMessage } from '@/components/types';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      addToast('Please enter an email address for subscription', 'error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      addToast('Subscribed successfully for BioTrans-AI 2027 updates!', 'success');
      setEmail('');
    }, 1000);
  };

  return (
    <>
      <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 font-sans">
        {/* Main Grid content */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

            {/* Column 1: Organizer & Main Theme */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-slate-800 flex items-center justify-center text-white text-lg font-black shadow-md border border-blue-500/20">
                  B
                </div>
                <div>
                  <h3 className="font-extrabold text-xl text-white tracking-tight">BioTrans-AI 2027</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">International Conference</p>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-light">
                International Conference on Next-Generation Biomaterials: Converging AI, Innovation, Tissue Engineering, and Translational Research for Clinical Implant Technologies.
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/50 border border-blue-800/30 text-blue-400 text-xs font-medium">
                  SBAOI Invites You
                </span>
              </div>

              {/* Newsletter subscription */}
              <form onSubmit={handleSubscribe} className="pt-2 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 px-3 py-1.5 text-xs rounded-lg bg-slate-800 border border-slate-700 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-60 flex items-center gap-1"
                >
                  <Send className="w-3 h-3" />
                </button>
              </form>
            </div>

            {/* Column 2: Prestigious Awards */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-500" />
                <span>SBAOI Awards & Honors</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                {[
                  'Chandra P. Sharma Award',
                  'MAHE "Young Scientist" Award',
                  'Bajpai-Saha "Student" Award',
                  'Young Women Innovator Award',
                  'Oral/Poster Award',
                  'Best Thesis Award (UG-PG)',
                ].map((award) => (
                  <li key={award} className="flex items-center gap-2 hover:text-white transition-colors">
                    <ChevronRight className="w-3 h-3 text-blue-500" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Location / Dates */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span>Venue & Coordinates</span>
              </h4>
              <div className="space-y-3.5 text-xs text-slate-400">
                <div className="flex gap-2.5 items-start">
                  <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">University of Madras</p>
                    <p className="text-slate-400 font-light mt-0.5">Guindy Campus, Chennai, Tamil Nadu, India</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <Calendar className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Jan 6 - 9, 2027</p>
                    <p className="text-slate-500 font-light mt-0.5">Block your dates!</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-center">
                  <Mail className="w-4 h-4 text-blue-500 shrink-0" />Email :
                  <a href="mailto:directorstpic@gmail.com" className="hover:text-white transition-colors underline decoration-slate-800 hover:decoration-blue-500">
                    directorstpic@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Column 4: SBAOI Distinctions */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-blue-500" />
                <span>SBAOI Distinctions</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Explore the prestigious professional milestones and honors presented by the Society.
              </p>

              <ul className="space-y-2.5 text-xs text-slate-400 pt-1">
                <li
                  onClick={() => addToast('SBAOI Awards details are updated dynamically on the main portal.', 'info')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>SBAOI Awards</span>
                </li>
                <li
                  onClick={() => addToast('SBAOI Fellowship application details will be sent via circular.', 'info')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>SBAOI Fellowship</span>
                </li>
                <li
                  onClick={() => addToast('SBAOI Honorary Fellowship is awarded by the President of SBAOI.', 'info')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>SBAOI Honorary Fellowship</span>
                </li>
              </ul>

              <div className="flex items-center gap-3 pt-3 text-xs text-slate-500">
                <a
                  href="https://biomaterials.org.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>biomaterials.org.in</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Sub-Footer */}
        <div className="bg-slate-950/40 border-t border-slate-800/80 py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2027 biotransai27. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#terms" onClick={(e) => { e.preventDefault(); addToast('Terms of Use summary page', 'info'); }} className="hover:text-white transition-colors">Terms of Use</a>
              <span>•</span>
              <a href="#privacy" onClick={(e) => { e.preventDefault(); addToast('Privacy Policy summary page', 'info'); }} className="hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <Toast toasts={toasts} onClose={removeToast} />
    </>
  );
}
