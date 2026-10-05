import React, { useState } from 'react';
import {
  ArrowLeft,
  ClockAlert,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Fingerprint,
  Send,
  History,
  ShieldCheck
} from 'lucide-react';

interface AttendanceRectificationViewProps {
  onBack: () => void;
  prefillData?: Record<string, any>;
}

export const AttendanceRectificationView: React.FC<AttendanceRectificationViewProps> = ({
  onBack
}) => {
  const [selectedDiscrepancy, setSelectedDiscrepancy] = useState('2026-09-26');
  const [shift, setShift] = useState('Shift A (06:00 – 14:00)');
  const [rectificationType, setRectificationType] = useState('Missed In-Punch (Morning)');
  const [correctedInTime, setCorrectedInTime] = useState('06:00');
  const [correctedOutTime, setCorrectedOutTime] = useState('14:02');
  const [reasonCategory, setReasonCategory] = useState('Biometric Sensor Malfunction');
  const [detailedRemarks, setDetailedRemarks] = useState(
    'Turnstile 3 at Gate 2 was unresponsive due to plant power switchover. Verified by Shift Leader K. Senthil.'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [pendingDiscrepancies, setPendingDiscrepancies] = useState([
    {
      date: '2026-09-26',
      shift: 'Shift A',
      issue: 'Missing In-Punch (Turnstile 3)',
      loggedOut: '14:02 PM',
      systemStatus: 'Half Day Flagged',
      resolution: 'Requires punch entry verification'
    }
  ]);

  const [pastRectifications, setPastRectifications] = useState([
    {
      id: 'RECT-8912',
      date: '14 Sep 2026',
      shift: 'Shift B',
      issue: 'Out-punch missed due to line emergency',
      corrected: '14:00 In / 22:15 Out',
      status: 'Approved & Regularized',
      approver: 'V. Sundaram (GM)',
      approvedDate: '15 Sep 2026'
    },
    {
      id: 'RECT-8750',
      date: '02 Sep 2026',
      shift: 'Shift A',
      issue: 'RFID Card misplaced during shift',
      corrected: '05:58 In / 14:00 Out',
      status: 'Approved & Regularized',
      approver: 'V. Sundaram (GM)',
      approvedDate: '03 Sep 2026'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setPendingDiscrepancies([]);
      setPastRectifications([
        {
          id: `RECT-${Math.floor(9000 + Math.random() * 900)}`,
          date: selectedDiscrepancy,
          shift,
          issue: `${rectificationType} (${reasonCategory})`,
          corrected: `${correctedInTime} In / ${correctedOutTime} Out`,
          status: 'Under Supervisor Review',
          approver: 'Pending: V. Sundaram',
          approvedDate: 'Today'
        },
        ...pastRectifications
      ]);
    }, 700);
  };

  return (
    <div className="space-y-6">
      {/* View Header */}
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
              Attendance Rectification
            </h1>
            <p className="text-xs text-slate-500">
              Regularize missed swipes, machine read failures and biometric discrepancies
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

      {/* Discrepancy Alert Banner */}
      {pendingDiscrepancies.length > 0 ? (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide">
                1 Unresolved Swipe Discrepancy Detected
              </h4>
              <p className="text-xs text-amber-800 mt-0.5">
                Date: <strong>26 Sep 2026</strong> · Shift A · Turnstile in-punch missing. Regularize before the payroll cut-off on 2nd of next month.
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedDiscrepancy('2026-09-26')}
            className="px-3.5 py-1.5 text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded-lg shadow-2xs whitespace-nowrap"
          >
            Auto-Fill This Date
          </button>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>All plant punch records for current payroll cycle are synchronized and verified.</span>
        </div>
      )}

      {/* Form & Past History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rectification Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
            <ClockAlert className="w-4 h-4 text-blue-600" />
            Regularization Request Form
          </h3>

          {submittedSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-emerald-900">
                  Rectification Request Dispatched!
                </h4>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Shift supervisor V. Sundaram and factory HR time-office have received your request. The salary calculation will automatically adjust upon approval.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Discrepancy Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={selectedDiscrepancy}
                  onChange={(e) => setSelectedDiscrepancy(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Scheduled Shift <span className="text-red-500">*</span>
                </label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Shift A (06:00 – 14:00)">Shift A (06:00 – 14:00)</option>
                  <option value="Shift B (14:00 – 22:00)">Shift B (14:00 – 22:00)</option>
                  <option value="Shift C (22:00 – 06:00)">Shift C (22:00 – 06:00)</option>
                  <option value="General Shift (08:30 – 17:00)">General Shift (08:30 – 17:00)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Discrepancy Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={rectificationType}
                  onChange={(e) => setRectificationType(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Missed In-Punch (Morning)">Missed In-Punch (Morning)</option>
                  <option value="Missed Out-Punch (Evening)">Missed Out-Punch (Evening)</option>
                  <option value="Both Swipes Missing (Present in Plant)">Both Swipes Missing (Present in Plant)</option>
                  <option value="Machine Delayed / Line Block">Machine Delayed / Line Block Check-in</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Reason Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={reasonCategory}
                  onChange={(e) => setReasonCategory(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Biometric Sensor Malfunction">Biometric Sensor Malfunction</option>
                  <option value="Forgot to Swipe at Turnstile">Forgot to Swipe at Turnstile</option>
                  <option value="RFID Card Damaged / Lost">RFID Card Damaged / Lost</option>
                  <option value="Emergency Plant Maintenance Transit">Emergency Plant Maintenance Transit</option>
                  <option value="Customer Trial Deployment">Customer Trial Deployment</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Corrected In-Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={correctedInTime}
                  onChange={(e) => setCorrectedInTime(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Corrected Out-Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={correctedOutTime}
                  onChange={(e) => setCorrectedOutTime(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Detailed Justification / Supervisor Note <span className="text-red-500">*</span>
              </label>
              <textarea
                value={detailedRemarks}
                onChange={(e) => setDetailedRemarks(e.target.value)}
                rows={3}
                placeholder="Explain the circumstance and note the witness colleague / shift supervisor..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                required
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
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
                <span>Submit Rectification</span>
              </button>
            </div>
          </form>
        </div>

        {/* Audit Trail & Past Rectifications */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <History className="w-4 h-4 text-blue-600" />
              Recent Regularization Logs
            </h4>

            <div className="space-y-3">
              {pastRectifications.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{item.date}</span>
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-emerald-50 text-emerald-700">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{item.issue}</p>
                  <p className="text-slate-500 text-[11px] font-mono">
                    Punch: {item.corrected}
                  </p>
                  <div className="pt-1 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400">
                    <span>{item.id}</span>
                    <span>{item.approver}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <h5 className="font-bold flex items-center gap-1.5 mb-1 text-slate-800">
              <Fingerprint className="w-4 h-4 text-blue-600" /> Biometric Sync Policy
            </h5>
            <p className="text-[11px] leading-relaxed">
              Max 2 regularizations allowed per payroll cycle without formal HR sanction. Consecutive missing punches require written counter-signature by the Plant Operations Head.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
