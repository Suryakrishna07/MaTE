import { useState } from 'react';
import { Users, Plus, Trash2, Check, Share2, Clipboard, ArrowRight, Smartphone, IndianRupee } from 'lucide-react';
import { GroupMember, FoodItem } from '../types';
import { FOOD_ITEMS } from '../data';

interface GroupOrderProps {
  onAddGroupItemsToCart: (itemsToAdd: { item: FoodItem; qty: number; guestName: string }[]) => void;
  onClose: () => void;
}

export default function GroupOrder({ onAddGroupItemsToCart, onClose }: GroupOrderProps) {
  const [members, setMembers] = useState<GroupMember[]>([
    { name: 'You (Surya)', isYou: true, items: [], paid: false },
    { name: 'Abhishek (Room 305)', isYou: false, items: [], paid: false },
    { name: 'Megha (Girls Hostel B)', isYou: false, items: [], paid: false },
  ]);
  const [newFriendName, setNewFriendName] = useState('');
  const [selectedFoodId, setSelectedFoodId] = useState(FOOD_ITEMS[0].id);
  const [selectedMemberIdx, setSelectedMemberIdx] = useState(0);

  const addFriend = () => {
    if (!newFriendName.trim()) return;
    if (members.some((m) => m.name.toLowerCase() === newFriendName.trim().toLowerCase())) return;
    setMembers((prev) => [
      ...prev,
      { name: newFriendName.trim(), isYou: false, items: [], paid: false },
    ]);
    setNewFriendName('');
  };

  const removeFriend = (idx: number) => {
    if (members[idx].isYou) return; // Cannot remove yourself
    setMembers((prev) => prev.filter((_, i) => i !== idx));
    if (selectedMemberIdx >= members.length - 1) {
      setSelectedMemberIdx(0);
    }
  };

  const addItemToMember = () => {
    const food = FOOD_ITEMS.find((f) => f.id === selectedFoodId);
    if (!food) return;

    setMembers((prev) => {
      const updated = [...prev];
      const member = updated[selectedMemberIdx];
      const existing = member.items.find((item) => item.itemName === food.name);

      if (existing) {
        existing.qty += 1;
      } else {
        member.items.push({
          itemName: food.name,
          price: food.price,
          qty: 1,
        });
      }
      return updated;
    });
  };

  const removeItemFromMember = (memberIdx: number, itemIdx: number) => {
    setMembers((prev) => {
      const updated = [...prev];
      updated[memberIdx].items = updated[memberIdx].items.filter((_, i) => i !== itemIdx);
      return updated;
    });
  };

  const calculateMemberTotal = (member: GroupMember) => {
    return member.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  const calculateGroupTotal = () => {
    return members.reduce((sum, member) => sum + calculateMemberTotal(member), 0);
  };

  const togglePaidStatus = (idx: number) => {
    setMembers((prev) => {
      const updated = [...prev];
      updated[idx].paid = !updated[idx].paid;
      return updated;
    });
  };

  const copyShareLink = (member: GroupMember) => {
    const total = calculateMemberTotal(member);
    const text = `Hey ${member.name}! Your share for the MaTE campus order is ₹${total}. Please pay via UPI to surya@upi. Thanks!`;
    navigator.clipboard.writeText(text);
    alert(`Copied request message for ${member.name} to clipboard!`);
  };

  const handleConfirmOrder = () => {
    const itemsToAdd: { item: FoodItem; qty: number; guestName: string }[] = [];
    
    members.forEach((m) => {
      m.items.forEach((item) => {
        const food = FOOD_ITEMS.find((f) => f.name === item.itemName);
        if (food) {
          itemsToAdd.push({
            item: food,
            qty: item.qty,
            guestName: m.name,
          });
        }
      });
    });

    if (itemsToAdd.length === 0) {
      alert('Please add some items to split before ordering!');
      return;
    }

    onAddGroupItemsToCart(itemsToAdd);
    alert('All group items merged into your cart successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-in flex flex-col max-h-[90vh]">
        
        {/* Header banner */}
        <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 text-black p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 stroke-[2.5]" />
            <div>
              <h3 className="font-display font-extrabold text-lg tracking-tight">Hostel Bill Splitting & Group Order</h3>
              <p className="text-[10px] font-mono tracking-wide uppercase text-slate-950/80">
                Order together. Pay together. Skip the manual calculations!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-black font-extrabold text-sm hover:bg-black/10 h-7 w-7 rounded-full flex items-center justify-center transition-all"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Left panel: Add friends & allocate food */}
          <div className="md:col-span-5 space-y-4 border-r border-slate-100 dark:border-slate-800 pr-0 md:pr-4">
            
            {/* Friend Addition */}
            <div>
              <label className="text-[10px] font-bold font-mono text-slate-400 dark:text-slate-500 block uppercase mb-1">
                Add Room Mates
              </label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Friend's Name"
                  value={newFriendName}
                  onChange={(e) => setNewFriendName(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  onClick={addFriend}
                  className="px-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Allocate food item */}
            <div className="bg-slate-50 dark:bg-slate-950/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-850">
              <span className="text-[9px] font-bold font-mono text-amber-600 block uppercase mb-2">
                Allocate Dishes to Friend
              </span>
              
              <div className="space-y-2">
                <div>
                  <label className="text-[9px] text-slate-400 block mb-0.5">Select Person</label>
                  <select
                    value={selectedMemberIdx}
                    onChange={(e) => setSelectedMemberIdx(Number(e.target.value))}
                    className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none"
                  >
                    {members.map((m, idx) => (
                      <option key={idx} value={idx}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] text-slate-400 block mb-0.5">Choose Food Item</label>
                  <select
                    value={selectedFoodId}
                    onChange={(e) => setSelectedFoodId(e.target.value)}
                    className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 text-slate-800 dark:text-white rounded-xl text-xs focus:outline-none"
                  >
                    {FOOD_ITEMS.map((food) => (
                      <option key={food.id} value={food.id}>
                        {food.name} (₹{food.price})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={addItemToMember}
                  className="w-full py-1.5 bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl text-xs transition-all shadow"
                >
                  Add Selected Dish
                </button>
              </div>
            </div>

            {/* UPI Generator Card simulation */}
            <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 p-3.5 rounded-2xl text-xs flex gap-3 items-center">
              <Smartphone className="w-8 h-8 text-emerald-500 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-850 dark:text-white text-xs">Direct UPI requests</h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-400 mt-0.5">
                  Sends direct quick-split links straight to your hostel friends.
                </p>
              </div>
            </div>

          </div>

          {/* Right panel: Active members and shares */}
          <div className="md:col-span-7 flex flex-col gap-3 min-h-0">
            <span className="text-[10px] font-bold font-mono text-slate-400 dark:text-slate-500 block uppercase">
              Current Split Breakdown
            </span>

            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {members.map((member, mIdx) => {
                const total = calculateMemberTotal(member);
                return (
                  <div
                    key={mIdx}
                    className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                          {member.name}
                          {member.isYou && (
                            <span className="px-1.5 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-700 text-[8px] rounded font-mono">
                              HOST
                            </span>
                          )}
                        </h4>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 block">
                          {member.items.length === 0 ? 'No items ordered yet' : `${member.items.length} items`}
                        </span>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-xs font-bold font-mono text-slate-900 dark:text-white block">
                          ₹{total}
                        </span>
                        {!member.isYou && total > 0 && (
                          <div className="flex gap-1.5 mt-1.5">
                            <button
                              onClick={() => togglePaidStatus(mIdx)}
                              className={`p-1 rounded-md text-[10px] flex items-center gap-0.5 font-bold transition-all ${
                                member.paid
                                  ? 'bg-green-100 text-green-700 dark:bg-green-950/40'
                                  : 'bg-slate-200 text-slate-600 dark:bg-slate-800'
                              }`}
                              title={member.paid ? 'Mark unpaid' : 'Mark paid'}
                            >
                              <Check className="w-3.5 h-3.5" />
                              {member.paid ? 'Paid' : 'Unpaid'}
                            </button>
                            <button
                              onClick={() => copyShareLink(member)}
                              className="p-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md"
                              title="Share UPI request link"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                        {!member.isYou && (
                          <button
                            onClick={() => removeFriend(mIdx)}
                            className="text-red-500 hover:text-red-600 text-[10px] mt-1 text-left block"
                          >
                            Remove MATE
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Member ordered items list */}
                    {member.items.length > 0 && (
                      <div className="mt-2.5 border-t border-slate-100 dark:border-slate-850/60 pt-2 space-y-1">
                        {member.items.map((item, iIdx) => (
                          <div key={iIdx} className="flex justify-between items-center text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="truncate max-w-[70%]">
                              {item.itemName} <b className="text-slate-400">x{item.qty}</b>
                            </span>
                            <div className="flex items-center gap-2">
                              <span>₹{item.price * item.qty}</span>
                              <button
                                onClick={() => removeItemFromMember(mIdx, iIdx)}
                                className="text-slate-300 hover:text-red-500"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Total display footer inside modal */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl shrink-0 mt-auto flex items-center justify-between border border-slate-800 shadow-inner">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-slate-400 block uppercase">
                  Merged Group Total
                </span>
                <span className="text-xl font-display font-black text-amber-400 flex items-center">
                  <IndianRupee className="w-4 h-4 stroke-[2]" /> {calculateGroupTotal()}
                </span>
              </div>
              
              <button
                onClick={handleConfirmOrder}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow"
              >
                Confirm split items & Cart add
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
