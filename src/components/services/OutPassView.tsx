import React, { useState } from 'react';
import {
  ArrowLeft,
  DoorOpen,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Send,
  Building,
  Printer
} from 'lucide-react';

interface OutPassViewProps {
  onBack: () => void;
}

export const OutPassView: React.FC<OutPassViewProps> = ({ onBack }) => {
  const [passType, setPassType] = useState('Official Outdoor Client Transit');
  const [gateNumber, setGateNumber] = useState('Gate #2 (Main Office / Logistics Gate)');
  const [departureTime, setDepartureTime] = useState('11:30 AM');
  const [expectedReturn, setExpectedReturn] = useState('02:30 PM Today');
  const [carryingMaterial, setCarryingMaterial] = useState('Yes (Company Laptop & Precision Micrometer)');
  const [remarks, setRemarks] = useState(
    'Dispatched for client plant sample fitting at Titan Engineering with returnable testing equipment.'
  );

  const [activeGatePass, setActiveGatePass] = useState<any>({
    passId: 'OP-9218',
    passType: 'Official Outdoor Client Transit',
    gate: 'Gate #2 (Main Office / Logistics Gate)',
    employee: 'Rajesh Kumar (EMP-84029)',
    department: 'Precision CNC Machining · Plant 2',
    validity: 'Valid until 03:00 PM Today',
    authorizedBy: 'V. Sundaram (General Manager)',
    qrToken: 'GATE-PASS-AUTH-OP9218-SEC2',
    securityStatus: 'Approved by Shift Supervisor · Scanned at Gate #2 Turnstile'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passHistory, setPassHistory] = useState([
    {
      id: 'OP-9104',
      date: '22 Sep 2026',
      type: 'Technical Seminar & Tooling Workshop',
      gate: 'Gate #1',
      status: 'Returned & Closed'
    },
    {
      id: 'OP-8942',
      date: '10 Sep 2026',
      type: 'Personal Medical Emergency',
      gate: 'Gate #3',
      status: 'Returned & Closed'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const newPassId = `OP-${Math.floor(9220 + Math.random() * 500)}`;
      const newPass = {
        passId: newPassId,
        passType,
        gate: gateNumber,
        employee: 'Rajesh Kumar (EMP-84029)',
        department: 'Precision CNC Machining · Plant 2',
        validity: `Valid until ${expectedReturn}`,
        authorizedBy: 'V. Sundaram (General Manager)',
        qrToken: `GATE-PASS-AUTH-${newPassId}-SEC`,
        securityStatus: 'Authorized · Ready for Security Turnstile Scan'
      };
      setActiveGatePass(newPass);
      setPassHistory([
        {
          id: newPassId,
          date: 'Today (30 Sep)',
          type: passType,
          gate: gateNumber.split('(')[0],
          status: 'Active Pass'
        },
        ...passHistory
      ]);
    }, 700);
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
              Factory Security Out Pass
            </h1>
            <p className="text-xs text-slate-500">
              Generate authorized digital gate exit passes for security turnstiles and perimeter gates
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

      {/* Active Digital Security Badge */}
      {activeGatePass && (
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden border border-blue-900">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                <ShieldCheck className="w-7 h-7 text-emerald-400" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
                  APEX DYNAMICS SECURITY PERIMETER
                </span>
                <h3 className="text-lg font-bold">Authorized Exit Gate Pass</h3>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-blue-200 block">Pass Serial No</span>
              <span className="text-base font-bold font-mono text-white">{activeGatePass.passId}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-5 items-center">
            <div className="flex flex-col items-center justify-center p-3 bg-white/10 rounded-xl border border-white/10 text-center">
              <QrCode className="w-24 h-24 text-white mb-2" />
              <span className="text-[10px] font-mono text-blue-200">{activeGatePass.qrToken}</span>
              <span className="text-[11px] font-semibold text-emerald-300 mt-1">Optical Scan Verified</span>
            </div>

            <div className="md:col-span-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-blue-300 block text-[11px]">Staff Name</span>
                <span className="font-semibold text-white">{activeGatePass.employee}</span>
              </div>
              <div>
                <span className="text-blue-300 block text-[11px]">Assigned Gate</span>
                <span className="font-semibold text-white">{activeGatePass.gate}</span>
              </div>
              <div>
                <span className="text-blue-300 block text-[11px]">Pass Category</span>
                <span className="font-semibold text-white">{activeGatePass.passType}</span>
              </div>
              <div>
                <span className="text-blue-300 block text-[11px]">Validity Window</span>
                <span className="font-semibold text-emerald-300 font-mono">{activeGatePass.validity}</span>
              </div>
              <div>
                <span className="text-blue-300 block text-[11px]">Authorized Signatory</span>
                <span className="font-semibold text-white">{activeGatePass.authorizedBy}</span>
              </div>
              <div>
                <span className="text-blue-300 block text-[11px]">Material Return Gate Log</span>
                <span className="font-semibold text-amber-300">Returnable Hardware Registered</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs text-blue-200">
            <span>Show this pass to factory CISF/Security Gate personnel at the biometric barrier.</span>
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Security Slip</span>
            </button>
          </div>
        </div>
      )}

      {/* Out Pass Request Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
            <DoorOpen className="w-4 h-4 text-blue-600" />
            Request New Factory Gate Pass
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pass Classification <span className="text-red-500">*</span>
                </label>
                <select
                  value={passType}
                  onChange={(e) => setPassType(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Official Outdoor Client Transit">Official Outdoor Client Transit</option>
                  <option value="Personal Emergency Exit">Personal Emergency Exit</option>
                  <option value="Medical Health Center Referral">Medical Health Center Referral</option>
                  <option value="External Training / Inspection">External Training / Inspection</option>
                  <option value="End of Shift Early Departure">End of Shift Early Departure</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Exit Security Gate <span className="text-red-500">*</span>
                </label>
                <select
                  value={gateNumber}
                  onChange={(e) => setGateNumber(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Gate #2 (Main Office / Logistics Gate)">Gate #2 (Main Office / Logistics Gate)</option>
                  <option value="Gate #1 (Heavy Machine & Foundry)">Gate #1 (Heavy Machine & Foundry)</option>
                  <option value="Gate #3 (Pedestrian East Turnstile)">Gate #3 (Pedestrian East Turnstile)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Departure Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={departureTime}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Expected Return / In-Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Carrying Factory Materials / Tools / Laptops?
              </label>
              <input
                type="text"
                value={carryingMaterial}
                onChange={(e) => setCarryingMaterial(e.target.value)}
                placeholder="List returnable items for security register check..."
                className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Detailed Purpose & Approval Justification <span className="text-red-500">*</span>
              </label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={3}
                className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                required
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onBack}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Generate Authorized Pass</span>
              </button>
            </div>
          </form>
        </div>

        {/* Gate History */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Past Out Pass Slips
            </h4>
            <div className="space-y-3">
              {passHistory.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{p.id}</span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {p.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{p.type}</p>
                  <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-200/60 flex justify-between">
                    <span>Gate: {p.gate}</span>
                    <span>{p.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <h5 className="font-bold mb-1 text-slate-800">Security Gate Directive</h5>
            <p className="text-[11px] leading-relaxed">
              Every staff member exiting through factory gates during working hours must possess an active digital out pass. Security personnel conduct random RFID badge scans.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
