import { useState } from 'react';
import { Award, Check, Sparkles, Gift, Zap, Shield, HelpCircle, ArrowRight, Star } from 'lucide-react';
import { User } from '../types';

interface PremiumMembershipProps {
  user: User;
  onSubscribe: (planName: string, price: number) => void;
}

export default function PremiumMembership({ user, onSubscribe }: PremiumMembershipProps) {
  const [selectedPlan, setSelectedPlan] = useState<'student' | 'monthly' | 'annual'>('student');
  const [pointsRedeemed, setPointsRedeemed] = useState(0);

  const PLANS = [
    {
      id: 'student',
      name: 'Student Premium Special',
      price: 99,
      duration: 'month',
      badge: 'POPULAR',
      saving: 'Save 60% with college email',
      description: 'Specially discounted for university dorm dwellers and campus hostel students.',
    },
    {
      id: 'monthly',
      name: 'Monthly Standard',
      price: 199,
      duration: 'month',
      saving: 'Standard plan',
      description: 'Flexible plan for visiting scholars and external campus boarders.',
    },
    {
      id: 'annual',
      name: 'Annual Ultimate',
      price: 899,
      duration: 'year',
      saving: 'Save ₹1500+ compared to monthly',
      description: 'Complete academic year protection. Never pay delivery fees for 365 days!',
    },
  ];

  const BENEFITS = [
    { icon: <Zap className="w-4 h-4 text-amber-500" />, title: 'Unlimited Free Delivery', desc: 'No delivery fee on any orders from any campus-adjacent hotel.' },
    { icon: <Sparkles className="w-4 h-4 text-rose-500" />, title: 'Priority Hostels Drop', desc: 'Delivery partners take the fast-lane corridor straight to your lobby.' },
    { icon: <Award className="w-4 h-4 text-yellow-500" />, title: 'Double Loyalty Points', desc: 'Earn 2x points on every burger, dosa, or biryani ordered.' },
    { icon: <Gift className="w-4 h-4 text-emerald-500" />, title: 'VIP Birthday Rewards', desc: 'A free lava cake and cold drink combo delivered on your special day.' },
    { icon: <Shield className="w-4 h-4 text-blue-500" />, title: 'Ad-Free Campus Experience', desc: 'Zero intrusive popups, focus only on the study snacks you love.' },
  ];

  // Loyalty points conversion: 10 points = ₹1
  const availableCashback = Math.floor(user.loyaltyPoints / 10);

  const handleRedeemPoints = () => {
    if (user.loyaltyPoints < 50) {
      alert('Minimum 50 loyalty points required to redeem cashback!');
      return;
    }
    setPointsRedeemed(availableCashback);
    alert(`Successfully converted ${user.loyaltyPoints} points into ₹${availableCashback} wallet cashback!`);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto">
      
      {/* Immersive Header */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 text-white p-6 sm:p-8 relative text-center sm:text-left">
        <div className="absolute top-4 right-4 bg-amber-500 text-black text-[10px] font-extrabold px-3 py-1 rounded-full shadow tracking-wider">
          👑 EXCLUSIVE FOR HOSTELITES
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-amber-400">
              Join MaTE Premium
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-md">
              Skip the delivery fees, get priority lobby drops, and secure double cashback points for your post-lecture cravings.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center min-w-[160px] self-center sm:self-auto">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400 animate-spin-slow" />
            <span className="text-[10px] font-mono text-slate-400 block mt-1">YOUR POINTS</span>
            <span className="text-xl font-bold font-mono text-white">{user.loyaltyPoints} pts</span>
            <span className="text-[9px] text-emerald-400 mt-1 block font-medium">
              = ₹{availableCashback} Cashback
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left column: Plan selection */}
        <div className="md:col-span-7 space-y-6">
          <span className="text-[10px] font-bold font-mono tracking-widest text-slate-400 block uppercase">
            Choose Your Semester Companion
          </span>

          <div className="grid grid-cols-1 gap-3">
            {PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id as any)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer relative ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500/[0.03] shadow-md'
                      : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-2.5 right-4 bg-amber-500 text-black text-[8px] font-extrabold px-2 py-0.5 rounded-full">
                      {plan.badge}
                    </span>
                  )}

                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {plan.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{plan.description}</p>
                      <span className="text-[10px] text-amber-600 font-mono block mt-2 font-bold">
                        {plan.saving}
                      </span>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                        ₹{plan.price}
                      </span>
                      <span className="text-xs text-slate-400 block">/ {plan.duration}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              const selectedObj = PLANS.find((p) => p.id === selectedPlan);
              if (selectedObj) {
                onSubscribe(selectedObj.name, selectedObj.price);
              }
            }}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-amber-400 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-black font-extrabold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 text-xs sm:text-sm"
          >
            Activate {PLANS.find((p) => p.id === selectedPlan)?.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right column: Benefits and Loyalty Redemption */}
        <div className="md:col-span-5 space-y-6">
          
          {/* List of Benefits */}
          <div className="space-y-4">
            <span className="text-[10px] font-bold font-mono tracking-widest text-slate-400 block uppercase">
              Premium Perks Included
            </span>

            <div className="space-y-3.5">
              {BENEFITS.map((b, idx) => (
                <div key={idx} className="flex gap-3 items-start text-xs sm:text-sm">
                  <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-xs">{b.title}</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Loyalty points redemption tool */}
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850/60 space-y-3">
            <h4 className="text-xs font-bold font-display text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              🎓 Loyalty Points Cash-Out
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Convert your earned points back into real dynamic wallet balance. 10 Loyalty Points = ₹1.
            </p>
            
            <div className="flex gap-2 items-center">
              <div className="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl font-mono text-xs text-slate-800 dark:text-white">
                Redeemable: <b className="text-emerald-500 font-bold">{user.loyaltyPoints} points</b>
              </div>
              <button
                onClick={handleRedeemPoints}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl text-xs font-extrabold transition-all"
              >
                Redeem
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
