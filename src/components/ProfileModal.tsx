import React from 'react';
import { X, Building2, Briefcase, MapPin, Phone, Mail, Award, Clock, Fingerprint, ShieldCheck } from 'lucide-react';
import { EmployeeProfile, LeaveBalance } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: EmployeeProfile;
  leaveBalance: LeaveBalance;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  employee,
  leaveBalance
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="employee-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-xl font-bold tracking-wider backdrop-blur-md">
              RK
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-white/20 text-white mb-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Permanent Staff · Active
              </div>
              <h2 id="employee-profile-title" className="text-xl font-bold">{employee.name}</h2>
              <p className="text-xs text-blue-100">{employee.role}</p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Quick ID Strip */}
          <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px] font-medium">Employee ID</span>
              <span className="font-semibold text-slate-800 font-mono">{employee.empId}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px] font-medium">Biometric Card</span>
              <span className="font-semibold text-slate-800 font-mono flex items-center gap-1">
                <Fingerprint className="w-3.5 h-3.5 text-blue-600" />
                {employee.biometricId}
              </span>
            </div>
          </div>

          {/* Department & Operational Assignment */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Deployment & Shift
            </h4>
            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-slate-500">Department:</span>
                <span className="font-medium text-slate-900">{employee.department}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-slate-500">Unit:</span>
                <span className="font-medium text-slate-900">{employee.unit}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-slate-500">Facility:</span>
                <span className="font-medium text-slate-900">{employee.plantLocation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-slate-500">Allocated Shift:</span>
                <span className="font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded">{employee.shift}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-slate-500">Reporting To:</span>
                <span className="font-medium text-slate-900">{employee.reportingManager}</span>
              </div>
            </div>
          </div>

          {/* Leave Quota Snapshot */}
          <div className="pt-2 border-t border-slate-100">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
              Available Leave Credits
            </h4>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100">
                <span className="block text-base font-bold text-blue-700 tabular-nums">
                  {leaveBalance.casual.available}
                </span>
                <span className="text-[11px] text-slate-500">Casual</span>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100">
                <span className="block text-base font-bold text-emerald-700 tabular-nums">
                  {leaveBalance.sick.available}
                </span>
                <span className="text-[11px] text-slate-500">Sick</span>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100">
                <span className="block text-base font-bold text-indigo-700 tabular-nums">
                  {leaveBalance.earned.available}
                </span>
                <span className="text-[11px] text-slate-500">Earned</span>
              </div>
              <div className="p-2.5 rounded-xl bg-purple-50/60 border border-purple-100">
                <span className="block text-base font-bold text-purple-700 tabular-nums">
                  {leaveBalance.compensatory.available}
                </span>
                <span className="text-[11px] text-slate-500">C-Off</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Contact & Emergency
            </h4>
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{employee.email}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{employee.phone}</span>
            </div>
            <div className="text-[11px] text-slate-400 pt-1">
              Joined {employee.joiningDate} · Blood Group: {employee.bloodGroup}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors shadow-sm"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
