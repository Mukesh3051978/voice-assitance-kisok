import React, { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  Car,
  CheckCircle2,
  Send,
  Building2,
  FileCheck
} from 'lucide-react';

interface OnDutyApplicationViewProps {
  onBack: () => void;
  prefillData?: Record<string, any>;
}

export const OnDutyApplicationView: React.FC<OnDutyApplicationViewProps> = ({
  onBack
}) => {
  const [odType, setOdType] = useState('Customer Plant Deployment & Commissioning');
  const [clientName, setClientName] = useState('Titan Engineering Precision Components Ltd');
  const [locationCity, setLocationCity] = useState('Hosur Manufacturing Zone, Tamil Nadu');
  const [startDate, setStartDate] = useState('2026-10-03');
  const [endDate, setEndDate] = useState('2026-10-04');
  const [conveyanceMode, setConveyanceMode] = useState('Company Dedicated Vehicle');
  const [advanceAmount, setAdvanceAmount] = useState('₹4,500 (Travel & Tool Contingency)');
  const [taskBrief, setTaskBrief] = useState(
    'CNC 5-Axis spindle realignment, test machining of aerospace turbine blade batch, and customer QA signoff.'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [pastODRecords, setPastODRecords] = useState([
    {
      id: 'OD-2026-441',
      client: 'Brembo Brake Systems India',
      dates: '19 Sep 2026 – 20 Sep 2026',
      purpose: 'Tool wear audit & fixture calibration',
      status: 'Approved & Settled',
      approver: 'V. Sundaram',
      conveyance: 'Cab / Fuel Reimbursement'
    },
    {
      id: 'OD-2026-389',
      client: 'Tata Motors Heavy Vehicle Division',
      dates: '04 Sep 2026',
      purpose: 'Crankshaft precision grinding inspection',
      status: 'Approved & Settled',
      approver: 'V. Sundaram',
      conveyance: 'Company Vehicle'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setPastODRecords([
        {
          id: `OD-2026-${Math.floor(500 + Math.random() * 400)}`,
          client: clientName,
          dates: `${startDate} to ${endDate}`,
          purpose: taskBrief,
          status: 'Submitted / Awaiting Dispatch Signoff',
          approver: 'Pending: V. Sundaram',
          conveyance: conveyanceMode
        },
        ...pastODRecords
      ]);
    }, 750);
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
              On Duty (OD) Application
            </h1>
            <p className="text-xs text-slate-500">
              Outdoor duty requisition for vendor facilities, client machine plants, and technical field trials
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* OD Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-600" />
            Outdoor Duty Requisition
          </h3>

          {submittedSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-emerald-900">
                  On Duty Requisition Filed!
                </h4>
                <p className="text-xs text-emerald-700 mt-0.5">
                  HR attendance ledger has noted your outdoor assignment. Your regular in/out punches will be marked as "Present (On Duty)" with TA/DA allowance eligibility.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  OD Duty Nature <span className="text-red-500">*</span>
                </label>
                <select
                  value={odType}
                  onChange={(e) => setOdType(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Customer Plant Deployment & Commissioning">Customer Plant Deployment & Commissioning</option>
                  <option value="Vendor Quality Audit & Source Inspection">Vendor Quality Audit & Source Inspection</option>
                  <option value="Machinery Testing & Prototyping">Machinery Testing & Prototyping</option>
                  <option value="Technical Seminar / Industrial Training">Technical Seminar / Industrial Training</option>
                  <option value="Government RTO / Factory Inspectorate">Government RTO / Factory Inspectorate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Client / Vendor Organization <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Destination Address / City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={locationCity}
                  onChange={(e) => setLocationCity(e.target.value)}
                  placeholder="Facility address or industrial estate..."
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mode of Travel / Conveyance <span className="text-red-500">*</span>
                </label>
                <select
                  value={conveyanceMode}
                  onChange={(e) => setConveyanceMode(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Company Dedicated Vehicle">Company Dedicated Vehicle (Van/Car)</option>
                  <option value="Own Two-Wheeler (Per Km Allowance)">Own Two-Wheeler (Per Km Allowance)</option>
                  <option value="Official Taxi / Cab Service">Official Taxi / Cab Service</option>
                  <option value="Train (AC Chair / Sleeper)">Train (AC Chair / Sleeper)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Departure Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Expected Return Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Travel Advance / DA Requisition (Optional)
              </label>
              <input
                type="text"
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(e.target.value)}
                className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Objective & Technical Deliverables <span className="text-red-500">*</span>
              </label>
              <textarea
                value={taskBrief}
                onChange={(e) => setTaskBrief(e.target.value)}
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
                <span>Submit OD Application</span>
              </button>
            </div>
          </form>
        </div>

        {/* History & TA Guidelines */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-blue-600" />
              Recent OD Deployments
            </h4>
            <div className="space-y-3">
              {pastODRecords.map((od) => (
                <div key={od.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{od.client}</span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {od.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] font-mono">{od.dates}</p>
                  <p className="text-slate-600 text-[11px] line-clamp-1">"{od.purpose}"</p>
                  <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-200/60 flex justify-between">
                    <span>{od.id}</span>
                    <span>{od.conveyance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900">
            <h5 className="font-bold mb-1">OD Reimbursement Note</h5>
            <p className="text-[11px] text-blue-700 leading-relaxed">
              Retain toll slips, customer signoff report, and fuel receipts. Submit claims within 7 days of plant return to the finance desk.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
