import React, { useState } from 'react';
import { User, School, KeyRound, MapPin, ChevronRight, Languages, Sparkles } from 'lucide-react';
import { HOSTELS, CAMPUS_BUILDINGS, LANGUAGES } from '../data';
import { User as UserType } from '../types';

interface LoginModalProps {
  onLoginSuccess: (user: UserType) => void;
  onClose: () => void;
  currentLanguage: string;
  onLanguageChange: (lang: string) => void;
}

export default function LoginModal({
  onLoginSuccess,
  onClose,
  currentLanguage,
  onLanguageChange,
}: LoginModalProps) {
  const [email, setEmail] = useState('suryakrishna1726@gmail.com');
  const [name, setName] = useState('Surya Krishna');
  const [selectedHostel, setSelectedHostel] = useState(HOSTELS[0].name);
  const [selectedBlock, setSelectedBlock] = useState(HOSTELS[0].blocks[0]);
  const [floor, setFloor] = useState('3');
  const [room, setRoom] = useState('304');
  const [academicBuilding, setAcademicBuilding] = useState(CAMPUS_BUILDINGS[0]);

  const handleHostelChange = (hostelName: string) => {
    setSelectedHostel(hostelName);
    const found = HOSTELS.find((h) => h.name === hostelName);
    if (found && found.blocks.length > 0) {
      setSelectedBlock(found.blocks[0]);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    onLoginSuccess({
      isLoggedIn: true,
      name: name,
      email: email,
      hostel: selectedHostel,
      block: selectedBlock,
      floor: floor,
      room: room,
      campusBuilding: academicBuilding,
      walletBalance: 350, // student pocket allowance
      isPremium: false,
      loyaltyPoints: 120,
      language: currentLanguage,
    });
    onClose();
  };

  const activeHostelBlocks = HOSTELS.find((h) => h.name === selectedHostel)?.blocks || [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-in">
        
        {/* Header Dining card style */}
        <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-rose-600 p-6 text-white text-center">
          <div className="absolute top-3 right-3">
            {/* Language dropdown in header */}
            <div className="flex items-center gap-1.5 bg-black/25 px-2 py-1 rounded-full text-xs font-mono">
              <Languages className="w-3 h-3" />
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent border-none text-white focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="text-black">
                    {l.flag} {l.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mx-auto h-12 w-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
            <School className="w-6 h-6 text-white" />
          </div>
          <h2 className="font-display font-black text-xl tracking-tight">MaTE Meal Pass Login</h2>
          <p className="text-[11px] text-white/90 font-mono tracking-wider mt-1 uppercase">
            University Campus Digital ID Verification
          </p>
          <div className="mt-3 inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full text-[10px]">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> Free desserts & student discounts await!
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          
          {/* Student details */}
          <div>
            <label className="text-[11px] font-bold font-mono tracking-wider text-slate-400 dark:text-slate-500 block uppercase mb-1">
              Student Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold font-mono tracking-wider text-slate-400 dark:text-slate-500 block uppercase mb-1">
              University Email address
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rollnumber@univ.edu"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Delivery Location: Hostel Wing */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
            <h4 className="text-[11px] font-bold font-mono tracking-wider text-amber-600 block uppercase mb-2 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Hostel & Campus Residence
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 dark:text-slate-500 block mb-0.5">Hostel Name</label>
                <select
                  value={selectedHostel}
                  onChange={(e) => handleHostelChange(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  {HOSTELS.map((h) => (
                    <option key={h.name} value={h.name}>
                      {h.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 dark:text-slate-500 block mb-0.5">Block / Wing</label>
                <select
                  value={selectedBlock}
                  onChange={(e) => setSelectedBlock(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  {activeHostelBlocks.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <div>
                <label className="text-[10px] text-slate-400 dark:text-slate-500 block mb-0.5">Floor Level</label>
                <input
                  type="text"
                  required
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  placeholder="e.g. 3rd Floor"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 dark:text-slate-500 block mb-0.5">Room Number</label>
                <input
                  type="text"
                  required
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  placeholder="e.g. 304"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="text-[10px] text-slate-400 dark:text-slate-500 block mb-0.5">
                Default Academic Building (if ordering during lectures)
              </label>
              <select
                value={academicBuilding}
                onChange={(e) => setAcademicBuilding(e.target.value)}
                className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                {CAMPUS_BUILDINGS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-black font-extrabold rounded-xl transition-all shadow-lg hover:shadow-orange-500/20 flex items-center justify-center gap-1.5 text-xs sm:text-sm"
          >
            Claim My Campus Pass
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </form>

        <div className="bg-slate-50 dark:bg-slate-950 p-4 text-center text-[10px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-850">
          🔒 Secured campus routing. Access limited to verified students & university residents.
        </div>
      </div>
    </div>
  );
}
