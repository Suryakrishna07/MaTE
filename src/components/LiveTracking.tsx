import { useState, useEffect } from 'react';
import { MapPin, Phone, MessageSquare, Clock, AlertTriangle, CheckCircle2, ShieldAlert, Award, Bike, Landmark } from 'lucide-react';
import { LiveOrder, Restaurant } from '../types';
import { CAMPUS_PICKUP_POINTS } from '../data';

interface LiveTrackingProps {
  order: LiveOrder;
  onClose: () => void;
  currentWeather: string;
  currentTraffic: string;
}

export default function LiveTracking({ order, onClose, currentWeather, currentTraffic }: LiveTrackingProps) {
  const [currentStep, setCurrentStep] = useState(order.currentStepIndex);
  const [eta, setEta] = useState(order.restaurant.deliveryTime || 15);
  const [predictedDelay, setPredictedDelay] = useState(0);
  const [pickupSpot, setPickupSpot] = useState('Hostel block Lobby Canopy');
  const [notification, setNotification] = useState('');
  const [loadingAi, setLoadingAi] = useState(true);

  // Fetch AI prediction on load
  useEffect(() => {
    async function fetchAiOptimization() {
      try {
        const res = await fetch('/api/gemini/delivery-predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            targetHostel: order.address.hostel,
            targetBuilding: order.address.campusBuilding,
            currentTraffic: currentTraffic,
            currentLocalTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            weather: currentWeather,
          }),
        });
        const data = await res.json();
        setPredictedDelay(data.delayMinutes || 0);
        setPickupSpot(data.recommendedPoint || 'Hostel block Lobby Canopy');
        setNotification(data.notificationMessage || '');
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingAi(false);
      }
    }

    fetchAiOptimization();
  }, [order, currentWeather, currentTraffic]);

  // Simulate order progress advancement over time
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < order.steps.length - 1) {
          const next = prev + 1;
          // Reduce ETA as order progresses
          setEta((currentEta) => Math.max(2, currentEta - Math.ceil(currentEta / (order.steps.length - prev))));
          return next;
        }
        clearInterval(interval);
        return prev;
      });
    }, 18000); // Advances every 18 seconds for realistic testing

    return () => clearInterval(interval);
  }, [order.steps.length]);

  const activeStep = order.steps[currentStep];

  // Calculate coordinates for the delivery scooter along the pathway
  const progressPercentage = (currentStep / (order.steps.length - 1)) * 100;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12">
      
      {/* Left Column: Map and Order Progress */}
      <div className="md:col-span-7 p-6 border-r border-slate-100 dark:border-slate-800 space-y-6">
        
        {/* Title bar */}
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-display font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
              Live Campus Delivery Tracking
            </h3>
            <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
              ORDER ID: #{order.id} | OTP: <b className="text-amber-500 font-bold">{order.otp}</b>
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-lg transition-colors"
          >
            Back to Shop
          </button>
        </div>

        {/* Dynamic SVG Campus Route Map Visualizer */}
        <div className="relative h-44 bg-slate-100 dark:bg-slate-950/80 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-850 flex flex-col justify-between p-4">
          <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded-full text-[9px] font-mono text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"></span>
            LIVE RADAR ACTIVE
          </div>

          {/* Schedulers or milestones in vector pathway */}
          <div className="absolute inset-0 p-4 flex items-center justify-between pointer-events-none">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold text-xs shadow">
                🏪
              </div>
              <span className="text-[9px] font-bold text-slate-400 mt-1">Bistro</span>
            </div>

            <div className="h-1 flex-1 mx-2 bg-slate-200 dark:bg-slate-800 relative rounded-full">
              {/* Animated progress bar indicator line */}
              <div
                style={{ width: `${progressPercentage}%` }}
                className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-1000"
              ></div>
              
              {/* Delivering scooter icon */}
              <div
                style={{ left: `${progressPercentage}%` }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-rose-500 text-white p-1 rounded-full shadow-lg transition-all duration-1000"
              >
                <Bike className="w-4 h-4 animate-bounce" />
              </div>

              {/* Campus Landmark checkpoints */}
              <div className="absolute left-[30%] -top-4 text-[9px] flex flex-col items-center">
                <Landmark className="w-3.5 h-3.5 text-slate-300" />
                <span className="text-[7px] text-slate-400">Library</span>
              </div>
              <div className="absolute left-[70%] -top-4 text-[9px] flex flex-col items-center">
                <Landmark className="w-3.5 h-3.5 text-slate-300" />
                <span className="text-[7px] text-slate-400">MAB Block</span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-xs shadow animate-pulse">
                🏢
              </div>
              <span className="text-[9px] font-bold text-slate-400 mt-1">{order.address.hostel.split(' ')[0]}</span>
            </div>
          </div>

          <div className="mt-auto flex justify-between items-center text-[10px] text-slate-400 font-mono z-10 bg-slate-900/5 dark:bg-black/20 p-1.5 rounded-lg">
            <span>START: {order.restaurant.name}</span>
            <span>END: {order.address.hostel} (Rm {order.address.room})</span>
          </div>
        </div>

        {/* Timeline of Order Status */}
        <div className="space-y-4">
          <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase">
            Order Status Journey
          </span>
          
          <div className="relative pl-6 border-l border-slate-100 dark:border-slate-800 space-y-4">
            {order.steps.map((step, idx) => {
              const isCompleted = idx < currentStep;
              const isCurrent = idx === currentStep;
              
              return (
                <div key={idx} className="relative text-xs sm:text-sm">
                  {/* Indicator bullet */}
                  <span
                    className={`absolute -left-[30px] top-0.5 h-4 w-4 rounded-full border-2 flex items-center justify-center text-[8px] font-bold ${
                      isCompleted
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : isCurrent
                        ? 'bg-amber-500 border-amber-500 text-black animate-pulse'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400'
                    }`}
                  >
                    {isCompleted ? '✓' : idx + 1}
                  </span>

                  <div>
                    <h4
                      className={`font-bold ${
                        isCompleted
                          ? 'text-slate-400 line-through'
                          : isCurrent
                          ? 'text-amber-500 font-black'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {step.label}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Right Column: ETA, AI Optimization, Rider Profile */}
      <div className="md:col-span-5 p-6 bg-slate-50 dark:bg-slate-950/40 flex flex-col justify-between space-y-6">
        
        {/* Live Timing details */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm text-center">
          <Clock className="w-8 h-8 text-amber-500 mx-auto mb-2 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest block text-slate-400 uppercase">
            ESTIMATED DELIVERY TIME
          </span>
          <span className="text-3xl font-display font-black text-slate-900 dark:text-white mt-1 block">
            {eta + predictedDelay} mins
          </span>
          {predictedDelay > 0 && (
            <span className="text-[10px] font-mono text-rose-500 font-bold block mt-1.5">
              (+{predictedDelay} min delay due to {currentWeather} & traffic)
            </span>
          )}
        </div>

        {/* AI Campus Routing recommendation */}
        <div className="bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-orange-500/10 border border-amber-500/20 p-4 rounded-2xl space-y-2">
          <h4 className="text-xs font-bold font-display text-amber-600 flex items-center gap-1.5">
            <MapPin className="w-4 h-4" /> AI Campus Drop-off Optimizer
          </h4>
          
          {loadingAi ? (
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping"></span>
              Gemini is predicting pathways...
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                RECOMMENDED SPOT: <b className="text-slate-800 dark:text-white">{pickupSpot}</b>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "{notification}"
              </p>
            </div>
          )}
        </div>

        {/* Delivery Partner Details Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl space-y-3 shadow-sm">
          <span className="text-[9px] font-bold font-mono text-slate-400 block uppercase tracking-wider">
            CAMPUS DELIVERY PARTNER
          </span>

          <div className="flex items-center gap-3">
            <img
              src={order.deliveryPartner.avatar}
              alt={order.deliveryPartner.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover border-2 border-amber-400"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {order.deliveryPartner.name}
              </h4>
              <span className="text-[10px] text-slate-400 font-mono block">
                {order.deliveryPartner.vehicle} | ⭐ {order.deliveryPartner.rating}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-50 dark:border-slate-800/60">
            <a
              href={`tel:${order.deliveryPartner.phone}`}
              className="py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-center font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-100 dark:border-slate-800"
            >
              <Phone className="w-3.5 h-3.5" /> Call Mate
            </a>
            <button
              onClick={() => alert(`Opening live chat with delivery mate ${order.deliveryPartner.name}...`)}
              className="py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-center font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-100 dark:border-slate-800"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Chat Mate
            </button>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/10 p-2.5 rounded-xl text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Contactless lobby drop enabled.
          </div>
        </div>

      </div>
    </div>
  );
}
