import React, { useState } from 'react';
import {
  ArrowLeft,
  UtensilsCrossed,
  Printer,
  QrCode,
  CheckCircle2,
  Clock,
  Sparkles,
  Coffee,
  Soup,
  Download
} from 'lucide-react';

interface CanteenTokenViewProps {
  onBack: () => void;
}

export const CanteenTokenView: React.FC<CanteenTokenViewProps> = ({ onBack }) => {
  const [selectedMeal, setSelectedMeal] = useState<'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner'>('Lunch');
  const [dietaryType, setDietaryType] = useState('Standard Executive Thali (Veg & Paneer)');
  const [diningHall, setDiningHall] = useState('Dining Hall B — Counter 2 (Heavy Machining Wing)');
  
  const [generatedToken, setGeneratedToken] = useState<any>({
    tokenId: 'TK-4820-L',
    meal: 'Executive Lunch',
    timeWindow: '12:00 PM – 02:00 PM',
    hall: 'Dining Hall B (Counter 2)',
    employee: 'Rajesh Kumar (EMP-84029)',
    cost: '₹0.00 (Company Subsidized)',
    status: 'Active · Ready for QR Scan',
    generatedTime: '11:42 AM Today',
    qrCodeVal: 'APEX-ESS-MEAL-84029-4820-20260930'
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [tokenHistory, setTokenHistory] = useState([
    {
      id: 'TK-4819-B',
      meal: 'South Indian Breakfast (Idli / Vada)',
      time: '07:45 AM (Today)',
      status: 'Redeemed & Scanned',
      hall: 'Dining Hall A'
    },
    {
      id: 'TK-4780-D',
      meal: 'Dinner Meal Combo',
      time: '08:15 PM (Yesterday)',
      status: 'Redeemed & Scanned',
      hall: 'Dining Hall B'
    },
    {
      id: 'TK-4762-L',
      meal: 'Executive Lunch',
      time: '12:30 PM (28 Sep)',
      status: 'Redeemed & Scanned',
      hall: 'Dining Hall B'
    }
  ]);

  const handleGenerateNew = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const randomNum = Math.floor(4821 + Math.random() * 500);
      const prefix = selectedMeal[0].toUpperCase();
      const newToken = {
        tokenId: `TK-${randomNum}-${prefix}`,
        meal: `${selectedMeal} — ${dietaryType.split('(')[0]}`,
        timeWindow:
          selectedMeal === 'Breakfast'
            ? '07:30 AM – 09:30 AM'
            : selectedMeal === 'Lunch'
            ? '12:00 PM – 02:00 PM'
            : selectedMeal === 'Snacks'
            ? '04:30 PM – 05:30 PM'
            : '07:30 PM – 09:30 PM',
        hall: diningHall,
        employee: 'Rajesh Kumar (EMP-84029)',
        cost: '₹0.00 (Company Subsidized)',
        status: 'Active · Ready for QR Scan',
        generatedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        qrCodeVal: `APEX-ESS-MEAL-84029-${randomNum}`
      };
      setGeneratedToken(newToken);
      setTokenHistory([
        {
          id: newToken.tokenId,
          meal: newToken.meal,
          time: `Just now (${selectedMeal})`,
          status: 'Active · Unclaimed',
          hall: diningHall
        },
        ...tokenHistory
      ]);
    }, 600);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Canteen Token Print
            </h1>
            <p className="text-xs text-slate-500">
              Generate scannable QR meal tokens for factory cafeteria turnstiles and meal counters
            </p>
          </div>
        </div>
        <button
          onClick={onBack}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Main Layout: Active Digital Token Card & Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Token Generator Form */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <UtensilsCrossed className="w-4 h-4 text-blue-600" />
            Meal Token Requisition
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Select Meal Slot
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'Breakfast', time: '07:30 - 09:30', icon: Coffee },
                { name: 'Lunch', time: '12:00 - 14:00', icon: UtensilsCrossed },
                { name: 'Snacks', time: '16:30 - 17:30', icon: Soup },
                { name: 'Dinner', time: '19:30 - 21:30', icon: UtensilsCrossed }
              ].map((m) => {
                const isSelected = selectedMeal === m.name;
                return (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => setSelectedMeal(m.name as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:bg-slate-50 bg-white'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 block">{m.name}</span>
                    <span className="text-[11px] text-slate-500 block font-mono">{m.time}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Dietary Preference / Menu
            </label>
            <select
              value={dietaryType}
              onChange={(e) => setDietaryType(e.target.value)}
              className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="Standard Executive Thali (Veg & Paneer)">Standard Executive Thali (Veg & Paneer)</option>
              <option value="South Indian Traditional Meals (Sambar, Rasam, Curd)">South Indian Traditional Meals (Sambar, Rasam, Curd)</option>
              <option value="High-Protein Boiled Egg & Sprout Combo">High-Protein Boiled Egg & Sprout Combo</option>
              <option value="Diet Salad & Seasonal Fresh Fruit Bowl">Diet Salad & Seasonal Fresh Fruit Bowl</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Cafeteria Counter / Dining Hall
            </label>
            <select
              value={diningHall}
              onChange={(e) => setDiningHall(e.target.value)}
              className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="Dining Hall B — Counter 2 (Heavy Machining Wing)">Dining Hall B — Counter 2 (Heavy Machining Wing)</option>
              <option value="Dining Hall A — Main Plant Administration">Dining Hall A — Main Plant Administration</option>
              <option value="Executive Dining Pavilion — Sector 4">Executive Dining Pavilion — Sector 4</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              onClick={handleGenerateNew}
              disabled={isGenerating}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isGenerating ? 'Generating QR Code...' : `Generate ${selectedMeal} Token`}</span>
            </button>
          </div>
        </div>

        {/* Digital QR Meal Token Pass Card (Real Printable Voucher) */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
          {/* Header of pass */}
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-slate-300">
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600">
                  APEX DYNAMICS FOOD SERVICES
                </span>
                <h3 className="text-base font-extrabold text-slate-900">Digital Meal Token</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                ACTIVE VOUCHER
              </span>
            </div>

            {/* Central QR Code Simulated Block */}
            <div className="my-5 flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="p-3 bg-white rounded-xl shadow-xs border border-slate-200 mb-2">
                <QrCode className="w-28 h-28 text-slate-900" />
              </div>
              <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">
                {generatedToken.tokenId}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {generatedToken.qrCodeVal}
              </span>
            </div>

            {/* Token Particulars */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Meal:</span>
                <span className="font-semibold text-slate-900">{generatedToken.meal}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Serving Window:</span>
                <span className="font-semibold text-slate-900 font-mono">{generatedToken.timeWindow}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Dining Hall:</span>
                <span className="font-semibold text-slate-900 truncate max-w-[180px]">{generatedToken.hall}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Beneficiary:</span>
                <span className="font-semibold text-slate-900">{generatedToken.employee}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Tariff:</span>
                <span className="font-bold text-emerald-600">{generatedToken.cost}</span>
              </div>
            </div>
          </div>

          {/* Print / Save Actions */}
          <div className="pt-4 mt-4 border-t border-dashed border-slate-300 flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex-1 py-2 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Token</span>
            </button>
            <button
              onClick={() => alert(`Downloaded Digital QR Pass for ${generatedToken.tokenId}`)}
              className="py-2 px-3 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
              title="Save to Phone Wallet"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Past Meal Tokens History */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Past Meal Token History
            </h4>
            <div className="space-y-3">
              {tokenHistory.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{item.id}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        item.status.includes('Active')
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{item.meal}</p>
                  <div className="flex justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-200/60">
                    <span>{item.hall}</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <h5 className="font-bold mb-1 text-slate-800">Canteen Policy</h5>
            <p className="text-[11px] leading-relaxed">
              Tokens are valid for 120 minutes from the time of issue. Please flash the QR code against the automated reader optical turnstile prior to picking your tray.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
