import React, { useState } from 'react';
import {
  ArrowLeft,
  FileCheck2,
  Clock,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Send,
  Zap,
  Layers,
  Building
} from 'lucide-react';
import { LEAVE_BALANCE } from '../../data/mockData';

interface ExtraHoursViewProps {
  onBack: () => void;
  prefillData?: Record<string, any>;
  onApplyForCOffLeave?: () => void;
}

export const ExtraHoursView: React.FC<ExtraHoursViewProps> = ({
  onBack,
  onApplyForCOffLeave
}) => {
  const [otDate, setOtDate] = useState('2026-09-29');
  const [shiftWorked, setShiftWorked] = useState('Shift A Extension (14:00 – 17:30)');
  const [durationHours, setDurationHours] = useState('3.5');
  const [machineLine, setMachineLine] = useState('CNC 5-Axis Milling Cell 2');
  const [jobOrderNo, setJobOrderNo] = useState('WO-78401 (Aerospace Flange Batch)');
  const [reason, setReason] = useState(
    'Urgent customer delivery shipment expedite for Titan Engineering. Machine changeover completed.'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [overtimeLedger, setOvertimeLedger] = useState([
    {
      id: 'OT-4921',
      date: '28 Sep 2026',
      shift: 'Shift A Extended',
      hours: '3.0 Hours',
      jobOrder: 'WO-78390',
      creditedAs: 'Compensatory Off Credit',
      status: 'Verified by Supervisor'
    },
    {
      id: 'OT-4882',
      date: '12 Sep 2026 (Saturday)',
      shift: 'Full Weekend Shift',
      hours: '8.0 Hours',
      jobOrder: 'WO-78104',
      creditedAs: '1.0 Full Day C-Off',
      status: 'Approved & Credited'
    },
    {
      id: 'OT-4710',
      date: '05 Sep 2026',
      shift: 'Breakdown Rectification',
      hours: '2.5 Hours',
      jobOrder: 'MAINT-04',
      creditedAs: 'Compensatory Off Credit',
      status: 'Approved & Credited'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setOvertimeLedger([
        {
          id: `OT-${Math.floor(4930 + Math.random() * 200)}`,
          date: otDate,
          shift: shiftWorked,
          hours: `${durationHours} Hours`,
          jobOrder: jobOrderNo,
          creditedAs: 'Pending Supervisor Signoff',
          status: 'Under Verification'
        },
        ...overtimeLedger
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
              Extra Hours Report & Compensatory Off (C-Off)
            </h1>
            <p className="text-xs text-slate-500">
              Log plant overtime shifts, verify supervisor machine orders, and convert extra hours into compensatory leave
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

      {/* C-Off Ledger Overview Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Available C-Off Balance</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-purple-600 font-mono tabular-nums">
              {LEAVE_BALANCE.compensatory.available}
            </span>
            <span className="text-xs text-purple-700 font-semibold">Days Ready</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Eligible for leave booking</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Total Hours Earned</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums">13.5</span>
            <span className="text-xs text-slate-500">Hours</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Logged this month</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">C-Off Days Availed</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums">1.0</span>
            <span className="text-xs text-slate-500">Day (Sep 21)</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Adjusted against roster</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <span className="text-xs font-semibold text-slate-400">Action</span>
          <button
            onClick={onApplyForCOffLeave}
            className="w-full mt-2 py-2 px-3 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-2xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Apply For C-Off</span>
          </button>
        </div>
      </div>

      {/* Form & Overtime History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* OT Requisition Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-blue-600" />
            Log Extra Shift / Overtime Hours
          </h3>

          {submittedSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-emerald-900">
                  Overtime Claim Logged Successfully!
                </h4>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Your overtime record has been submitted for Shift In-Charge endorsement. Once verified against machine logs, your C-Off ledger will update.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Overtime Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={otDate}
                  onChange={(e) => setOtDate(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Duration (Extra Hours) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="12"
                  value={durationHours}
                  onChange={(e) => setDurationHours(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Shift Description <span className="text-red-500">*</span>
                </label>
                <select
                  value={shiftWorked}
                  onChange={(e) => setShiftWorked(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Shift A Extension (14:00 – 17:30)">Shift A Extension (14:00 – 17:30)</option>
                  <option value="Shift B Pre-Shift Early In (11:00 – 14:00)">Shift B Pre-Shift Early In (11:00 – 14:00)</option>
                  <option value="Weekend / Sunday Special Overtime">Weekend / Sunday Special Overtime (8h)</option>
                  <option value="Plant Maintenance Night Callout">Plant Maintenance Night Callout</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Job Order / Work Order Reference <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={jobOrderNo}
                  onChange={(e) => setJobOrderNo(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Machine Line / Workstation
              </label>
              <input
                type="text"
                value={machineLine}
                onChange={(e) => setMachineLine(e.target.value)}
                className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Reason & Production Output Delivered <span className="text-red-500">*</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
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
                <span>Submit Extra Hours Log</span>
              </button>
            </div>
          </form>
        </div>

        {/* Ledger & Policy */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Recent Extra Hours Logs
            </h4>
            <div className="space-y-3">
              {overtimeLedger.map((row) => (
                <div key={row.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{row.date}</span>
                    <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
                      {row.hours}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{row.shift}</p>
                  <p className="text-slate-400 text-[10px] font-mono">{row.jobOrder}</p>
                  <div className="text-[10px] text-emerald-600 font-medium pt-1 border-t border-slate-200/60 flex justify-between">
                    <span>{row.id}</span>
                    <span>{row.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 text-xs text-purple-900">
            <h5 className="font-bold mb-1">C-Off Calculation Rule</h5>
            <p className="text-[11px] text-purple-700 leading-relaxed">
              Every 8 accumulated extra overtime hours equals 1 full day Compensatory Off. Extra hours may either be credited to C-Off or reimbursed in the monthly payroll cycle as per employee choice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
