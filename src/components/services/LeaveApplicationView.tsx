import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  UserCheck,
  Send,
  FileText,
  Mic
} from 'lucide-react';
import { LEAVE_BALANCE } from '../../data/mockData';

import { InteractiveVoiceHRModal } from '../InteractiveVoiceHRModal';

interface LeaveApplicationViewProps {
  onBack: () => void;
  prefillData?: Record<string, any>;
}

export const LeaveApplicationView: React.FC<LeaveApplicationViewProps> = ({
  onBack,
  prefillData
}) => {
  const [isVoiceHRModalOpen, setIsVoiceHRModalOpen] = useState(false);

  const [leaveType, setLeaveType] = useState(
    prefillData?.leaveType || 'Casual Leave (CL)'
  );
  const [fromDate, setFromDate] = useState(
    prefillData?.relativeDate === 'tomorrow'
      ? new Date(Date.now() + 86400000).toISOString().split('T')[0]
      : '2026-10-02'
  );
  const [toDate, setToDate] = useState('2026-10-02');
  const [isHalfDay, setIsHalfDay] = useState(false);
  const [halfDaySession, setHalfDaySession] = useState<'First Half' | 'Second Half'>('First Half');
  const [reason, setReason] = useState(prefillData?.reason || 'Urgent family engagement');
  const [emergencyPhone, setEmergencyPhone] = useState('+91 98401 23891');
  const [relieverColleague, setRelieverColleague] = useState('K. Senthil (CNC Tech-1)');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Past Applications
  const [pastLeaves, setPastLeaves] = useState([
    {
      id: 'LV-2026-092',
      type: 'Sick Leave (SL)',
      dates: '18 Sep 2026 (1 Day)',
      reason: 'Seasonal viral fever',
      status: 'Approved',
      approvedBy: 'V. Sundaram',
      appliedOn: '17 Sep 2026'
    },
    {
      id: 'LV-2026-081',
      type: 'Earned Leave (EL)',
      dates: '28 Aug 2026 – 31 Aug 2026 (4 Days)',
      reason: 'Annual family festival visit',
      status: 'Approved',
      approvedBy: 'V. Sundaram',
      appliedOn: '15 Aug 2026'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmModal(true);
  };

  const handleConfirmSubmission = () => {
    setShowConfirmModal(false);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setPastLeaves([
        {
          id: `LV-2026-${Math.floor(100 + Math.random() * 900)}`,
          type: leaveType,
          dates: `${fromDate} to ${toDate} (${isHalfDay ? '0.5 Day' : '1 Day'})`,
          reason,
          status: 'Pending Manager Approval',
          approvedBy: 'Pending: V. Sundaram',
          appliedOn: 'Today, 2026-09-30'
        },
        ...pastLeaves
      ]);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* View Header with Breadcrumbs & Back */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Leave Application
            </h1>
            <p className="text-xs text-slate-500">
              Apply for scheduled or medical leave with supervisor endorsement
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

      {/* Leave Balance Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Casual Leave (CL)</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700">Annual</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 tabular-nums">
              {LEAVE_BALANCE.casual.available}
            </span>
            <span className="text-xs text-slate-400">/ {LEAVE_BALANCE.casual.total} Days</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Short notice personal work</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Sick Leave (SL)</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">Medical</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 tabular-nums">
              {LEAVE_BALANCE.sick.available}
            </span>
            <span className="text-xs text-slate-400">/ {LEAVE_BALANCE.sick.total} Days</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Medical certificate for &gt;2 days</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Earned Leave (EL)</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">Privilege</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 tabular-nums">
              {LEAVE_BALANCE.earned.available}
            </span>
            <span className="text-xs text-slate-400">/ {LEAVE_BALANCE.earned.total} Days</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Requires 7 days advance notice</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Compensatory Off</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-700">OT Credit</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 tabular-nums">
              {LEAVE_BALANCE.compensatory.available}
            </span>
            <span className="text-xs text-slate-400">/ {LEAVE_BALANCE.compensatory.total} Days</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Expires within 90 days of overtime</p>
        </div>
      </div>

      {/* Main Content Grid: Application Form & Past History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Container */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-3">
              <h3 className="text-base font-bold text-slate-900">
                New Leave Request Form
              </h3>
              <button
                type="button"
                onClick={() => setIsVoiceHRModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs font-semibold transition-colors"
              >
                <Mic className="w-3.5 h-3.5" />
                Fill by Voice
              </button>
            </div>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-blue-600" />
              Approver: V. Sundaram (GM)
            </span>
          </div>

          {submittedSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-emerald-900">
                  Leave Application Dispatched Successfully!
                </h4>
                <p className="text-xs text-emerald-700 mt-1">
                  Your supervisor V. Sundaram has been notified for biometric roster alignment. You will receive an SMS and portal notification once approved.
                </p>
                <button
                  onClick={() => setSubmittedSuccess(false)}
                  className="mt-3 text-xs font-semibold text-emerald-800 hover:text-emerald-900 underline"
                >
                  Submit Another Leave Application
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Leave Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Casual Leave (CL)">Casual Leave (CL) — 5 Available</option>
                  <option value="Sick Leave (SL)">Sick Leave (SL) — 7 Available</option>
                  <option value="Earned Leave (EL)">Earned Leave (EL) — 14 Available</option>
                  <option value="Compensatory Off (C-Off)">Compensatory Off (C-Off) — 2.5 Available</option>
                  <option value="Maternity / Paternity Leave">Special Paternity Leave</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Reliever / Handover Person <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={relieverColleague}
                  onChange={(e) => setRelieverColleague(e.target.value)}
                  placeholder="Colleague who handles your station"
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  From Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  To Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            {/* Half Day Option */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={isHalfDay}
                  onChange={(e) => setIsHalfDay(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
                <span>Apply as Half-Day Leave</span>
              </label>

              {isHalfDay && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHalfDaySession('First Half')}
                    className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
                      halfDaySession === 'First Half'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    1st Half (06:00 – 10:00)
                  </button>
                  <button
                    type="button"
                    onClick={() => setHalfDaySession('Second Half')}
                    className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
                      halfDaySession === 'Second Half'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    2nd Half (10:00 – 14:00)
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Reason for Leave <span className="text-red-500">*</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                placeholder="Specify precise purpose (e.g. personal urgent work, medical rest, etc.)..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Emergency Contact Number
              </label>
              <input
                type="text"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                className="w-full text-xs py-2 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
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
                <span>Review & Submit Application</span>
              </button>
            </div>
          </form>
        </div>

        {/* Recent Applications Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              Past Applications
            </h4>

            <div className="space-y-3">
              {pastLeaves.map((leave) => (
                <div
                  key={leave.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{leave.type}</span>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                        leave.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {leave.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {leave.dates}
                  </p>
                  <p className="text-slate-500 text-[11px] line-clamp-1 italic">
                    "{leave.reason}"
                  </p>
                  <div className="pt-1 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400">
                    <span>{leave.id}</span>
                    <span>{leave.approvedBy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs text-blue-900">
            <h5 className="font-bold flex items-center gap-1.5 mb-1 text-blue-800">
              <AlertCircle className="w-4 h-4" /> Company Leave Policy
            </h5>
            <p className="text-[11px] text-blue-700 leading-relaxed">
              Casual leave must not exceed 3 consecutive days. For medical absences greater than 2 days, upload doctor fitness certification upon return to work.
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Confirm Leave Application Submission
            </h3>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Please review the details before sending to your department supervisor:
            </p>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs mb-5">
              <div className="flex justify-between">
                <span className="text-slate-500">Leave Type:</span>
                <span className="font-semibold text-slate-900">{leaveType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Duration:</span>
                <span className="font-semibold text-slate-900">
                  {fromDate} {fromDate !== toDate ? `to ${toDate}` : ''} ({isHalfDay ? '0.5 Day' : '1 Day'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reliever:</span>
                <span className="font-semibold text-slate-900">{relieverColleague}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reason:</span>
                <span className="font-semibold text-slate-900 truncate max-w-[200px]">{reason}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 rounded-xl"
              >
                Modify Details
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmission}
                className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm"
              >
                Confirm & Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Voice HR Modal */}
      <InteractiveVoiceHRModal 
        isOpen={isVoiceHRModalOpen} 
        onClose={() => setIsVoiceHRModalOpen(false)}
        onComplete={(data) => {
          if (data.leaveType) setLeaveType(data.leaveType);
          if (data.dates) {
            // Very simple date mapping for demo purposes
            if (data.dates === 'Tomorrow') {
              setFromDate(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
              setToDate(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
            } else if (data.dates === 'Today') {
              setFromDate(new Date().toISOString().split('T')[0]);
              setToDate(new Date().toISOString().split('T')[0]);
            }
          }
        }}
      />
    </div>
  );
};
