import React, { useState } from 'react';
import {
  ArrowLeft,
  Timer,
  Clock,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Send,
  Building,
  UserCheck
} from 'lucide-react';

interface PermissionSlipViewProps {
  onBack: () => void;
  prefillData?: Record<string, any>;
}

export const PermissionSlipView: React.FC<PermissionSlipViewProps> = ({
  onBack,
  prefillData
}) => {
  const [duration, setDuration] = useState(prefillData?.duration || '2 Hours');
  const [permissionDate, setPermissionDate] = useState('2026-09-30');
  const [fromTime, setFromTime] = useState('11:00');
  const [toTime, setToTime] = useState('13:00');
  const [permissionType, setPermissionType] = useState('Personal Urgent Domestic Work');
  const [reason, setReason] = useState(
    prefillData?.reason || 'Bank token verification & notary document submission'
  );
  const [gateNo, setGateNo] = useState('Gate #2 (Main Office / Visitor)');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSlip, setActiveSlip] = useState<any>(null);

  const [permissionUsage] = useState({
    monthlyQuotaHours: 2.0,
    usedHours: 0.0,
    remainingHours: 2.0
  });

  const [historySlips] = useState([
    {
      id: 'PS-4820',
      date: '12 Sep 2026',
      time: '14:30 – 16:00 (1.5 hrs)',
      type: 'Personal Medical Consultation',
      status: 'Approved & Completed',
      approver: 'V. Sundaram'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const newSlip = {
        id: `PS-${Math.floor(5000 + Math.random() * 4000)}`,
        date: permissionDate,
        time: `${fromTime} – ${toTime} (${duration})`,
        type: permissionType,
        reason,
        gate: gateNo,
        status: 'Active Pass Issued',
        issuedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        securityScanStatus: 'Pending at Gate'
      };
      setActiveSlip(newSlip);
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
              Permission Slip Request
            </h1>
            <p className="text-xs text-slate-500">
              Request 1–2 hours short mid-shift permission without deduction from regular leave quota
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

      {/* Monthly Quota Metric */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Monthly Policy Quota</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 font-mono">
              {permissionUsage.monthlyQuotaHours}
            </span>
            <span className="text-xs text-slate-500">Hours / Month</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Non-cumulative short exit allowance</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Consumed This Month</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 font-mono">
              {permissionUsage.usedHours}
            </span>
            <span className="text-xs text-slate-500">Hours</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">0 permissions logged in Sep 2026</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Available Balance</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-emerald-600 font-mono">
              {permissionUsage.remainingHours}
            </span>
            <span className="text-xs text-emerald-600 font-semibold">Hours Available</span>
          </div>
          <p className="text-[11px] text-emerald-700 mt-1">Eligible for instant approval</p>
        </div>
      </div>

      {/* Active Slip Card (if generated) */}
      {activeSlip && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                <QrCode className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-emerald-400 tracking-wider uppercase">
                  Digital Factory Exit Pass Active
                </span>
                <h3 className="text-lg font-bold">Pass #{activeSlip.id}</h3>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-blue-200 block">Valid Window Today</span>
              <span className="text-sm font-bold font-mono text-white">{activeSlip.time}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 text-xs">
            <div>
              <span className="text-blue-300 block text-[11px]">Employee</span>
              <span className="font-semibold">Rajesh Kumar (EMP-84029)</span>
            </div>
            <div>
              <span className="text-blue-300 block text-[11px]">Authorized Exit</span>
              <span className="font-semibold">{activeSlip.gate}</span>
            </div>
            <div>
              <span className="text-blue-300 block text-[11px]">Type / Category</span>
              <span className="font-semibold">{activeSlip.type}</span>
            </div>
            <div>
              <span className="text-blue-300 block text-[11px]">Security Gate Status</span>
              <span className="font-semibold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Turnstile Scan
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs text-blue-200">
            <span>Show this digital pass to Security Officer on duty at turnstile gate.</span>
            <button
              onClick={() => setActiveSlip(null)}
              className="text-xs font-semibold text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors"
            >
              Generate Another
            </button>
          </div>
        </div>
      )}

      {/* Request Form & History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Timer className="w-4 h-4 text-blue-600" />
            Apply Short Permission
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Permission Duration <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['1 Hour', '1.5 Hours', '2 Hours'].map((dur) => (
                    <button
                      key={dur}
                      type="button"
                      onClick={() => setDuration(dur)}
                      className={`py-2 text-xs font-medium rounded-xl border transition-all ${
                        duration === dur
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Permission Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={permissionDate}
                  onChange={(e) => setPermissionDate(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Expected Exit Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={fromTime}
                  onChange={(e) => setFromTime(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Expected Return Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={toTime}
                  onChange={(e) => setToTime(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Permission Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={permissionType}
                  onChange={(e) => setPermissionType(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Personal Urgent Domestic Work">Personal Urgent Domestic Work</option>
                  <option value="Medical / Dental Consultation">Medical / Dental Consultation</option>
                  <option value="Government / Banking Formalities">Government / Banking Formalities</option>
                  <option value="Child School / Academic Meet">Child School / Academic Meet</option>
                  <option value="Company Dispatch / Transit">Company Dispatch / Transit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Security Exit Gate <span className="text-red-500">*</span>
                </label>
                <select
                  value={gateNo}
                  onChange={(e) => setGateNo(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Gate #1 (Main Engineering)">Gate #1 (Main Engineering)</option>
                  <option value="Gate #2 (Main Office / Visitor)">Gate #2 (Main Office / Visitor)</option>
                  <option value="Gate #3 (Turnstile East)">Gate #3 (Turnstile East)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Detailed Purpose & Handover Arrangement <span className="text-red-500">*</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={2}
                placeholder="Brief reason and confirmed machine station handover..."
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
                <span>Issue Permission Slip</span>
              </button>
            </div>
          </form>
        </div>

        {/* Info & Policy */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Past Permission Slips
            </h4>
            <div className="space-y-3">
              {historySlips.map((slip) => (
                <div key={slip.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{slip.date}</span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {slip.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] font-mono">{slip.time}</p>
                  <p className="text-slate-500 text-[11px]">{slip.type}</p>
                  <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-200/60">
                    Signatory: {slip.approver}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900">
            <h5 className="font-bold flex items-center gap-1.5 mb-1 text-amber-800">
              <AlertCircle className="w-4 h-4 text-amber-600" /> Plant Security Instruction
            </h5>
            <p className="text-[11px] text-amber-700 leading-relaxed">
              Upon leaving the plant premises, punch your biometric card at the security gate turnstile. The security scanner links this slip with your exit timestamp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
