import React from 'react';
import { GraduationCap, Code2, Database, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                Smart Student Task Management System
              </p>
              <p className="text-xs text-slate-500">
                MCA Full Stack Web Development CA-3 Assessment
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap justify-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              <Code2 className="w-3 h-3" /> React 19 & Vite
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Database className="w-3 h-3" /> MongoDB Atlas
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              <ShieldCheck className="w-3 h-3" /> JWT & Express
            </span>
          </div>

          <div className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} SmartTask. Built for Academic Excellence.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
