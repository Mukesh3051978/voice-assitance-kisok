import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck2,
  Clock,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Fingerprint,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface MyAttendanceViewProps {
  onBack: () => void;
}

export const MyAttendanceView: React.FC<MyAttendanceViewProps> = ({ onBack }) => {
  const [selectedDay, setSelectedDay] = useState(26);

  // Month: September 2026 (30 days, Sep 1 2026 was a Tuesday)
  const attendanceDays = [
    { day: 1, shift: 'Shift A', in: '05:56', out: '14:02', status: 'Present', hours: '8.1h' },
    { day: 2, shift: 'Shift A', in: '05:58', out: '14:00', status: 'Present', hours: '8.0h' },
    { day: 3, shift: 'Shift A', in: '06:01', out: '14:05', status: 'Present', hours: '8.1h' },
    { day: 4, shift: 'Shift A', in: '05:55', out: '14:02', status: 'Present', hours: '8.1h' },
    { day: 5, shift: 'Shift A', in: '05:59', out: '14:01', status: 'Present', hours: '8.0h' },
    { day: 6, shift: 'Sunday', in: '-', out: '-', status: 'Weekly Off', hours: '-' },
    { day: 7, shift: 'Shift A', in: '05:58', out: '14:04', status: 'Present', hours: '8.1h' },
    { day: 8, shift: 'Shift A', in: '05:57', out: '14:00', status: 'Present', hours: '8.0h' },
    { day: 9, shift: 'Shift A', in: '06:02', out: '14:08', status: 'Present', hours: '8.1h' },
    { day: 10, shift: 'Shift A', in: '05:54', out: '14:01', status: 'Present', hours: '8.1h' },
    { day: 11, shift: 'Shift A', in: '05:58', out: '14:05', status: 'Present', hours: '8.1h' },
    { day: 12, shift: 'Shift A', in: '06:00', out: '17:00', status: 'Present + OT', hours: '11.0h' },
    { day: 13, shift: 'Sunday', in: '-', out: '-', status: 'Weekly Off', hours: '-' },
    { day: 14, shift: 'Shift B', in: '13:58', out: '22:04', status: 'Present', hours: '8.1h' },
    { day: 15, shift: 'Shift B', in: '13:56', out: '22:02', status: 'Present', hours: '8.1h' },
    { day: 16, shift: 'Shift B', in: '13:55', out: '22:05', status: 'Present', hours: '8.2h' },
    { day: 17, shift: 'Shift B', in: '13:59', out: '22:01', status: 'Present', hours: '8.0h' },
    { day: 18, shift: 'Sick Leave', in: '-', out: '-', status: 'Sick Leave', hours: '-' },
    { day: 19, shift: 'Shift B', in: '13:58', out: '22:00', status: 'Present', hours: '8.0h' },
    { day: 20, shift: 'Sunday', in: '-', out: '-', status: 'Weekly Off', hours: '-' },
    { day: 21, shift: 'Shift B', in: '13:54', out: '22:03', status: 'Present', hours: '8.1h' },
    { day: 22, shift: 'Shift B', in: '13:57', out: '22:05', status: 'Present', hours: '8.1h' },
    { day: 23, shift: 'Shift B', in: '13:59', out: '22:02', status: 'Present', hours: '8.0h' },
    { day: 24, shift: 'Shift B', in: '13:58', out: '22:00', status: 'Present', hours: '8.0h' },
    { day: 25, shift: 'Shift B', in: '13:55', out: '22:06', status: 'Present', hours: '8.2h' },
    { day: 26, shift: 'Shift A', in: 'Missed', out: '14:02', status: 'Rectified', hours: '8.0h' },
    { day: 27, shift: 'Sunday', in: '-', out: '-', status: 'Weekly Off', hours: '-' },
    { day: 28, shift: 'Shift A', in: '05:57', out: '14:01', status: 'Present', hours: '8.0h' },
    { day: 29, shift: 'Shift A', in: '05:58', out: '14:03', status: 'Present', hours: '8.1h' },
    { day: 30, shift: 'Shift A', in: '05:58', out: 'Active', status: 'Present Today', hours: 'Running' }
  ];

  const currentRecord = attendanceDays.find((d) => d.day === selectedDay) || attendanceDays[29];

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
              My Attendance & Punch Logs
            </h1>
            <p className="text-xs text-slate-500">
              Monthly biometric turnstile logs, shift rotation roster and overtime working hours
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

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Total Shift Days</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900 font-mono">26</span>
            <span className="text-xs text-slate-500">Days</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">4 Sundays Weekly Off</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Days Present</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-emerald-600 font-mono">25</span>
            <span className="text-xs text-emerald-600 font-semibold">(96.2%)</span>
          </div>
          <p className="text-[11px] text-emerald-700 mt-1">Zero unapproved absence</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Leaves Availed</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-blue-600 font-mono">1.0</span>
            <span className="text-xs text-slate-500">Day (Sick)</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Sanctioned on 18 Sep</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Overtime Credited</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-purple-600 font-mono">6.5</span>
            <span className="text-xs text-slate-500">Hours</span>
          </div>
          <p className="text-[11px] text-purple-700 mt-1">Converted to C-Off balance</p>
        </div>
      </div>

      {/* Main Calendar & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Calendar View */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-blue-600" />
              <h3 className="text-base font-bold text-slate-900">
                September 2026 Shift Roster
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Present
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Leave
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" /> Off
              </span>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-400 mb-2">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Calendar Grid: Sep 1 2026 is Tuesday, so 2 empty cells for Sun & Mon */}
          <div className="grid grid-cols-7 gap-2">
            <div className="p-2 min-h-16 rounded-xl bg-slate-50/50 border border-transparent" />
            <div className="p-2 min-h-16 rounded-xl bg-slate-50/50 border border-transparent" />
            {attendanceDays.map((item) => {
              const isSelected = selectedDay === item.day;
              const isSunday = item.shift === 'Sunday';
              const isLeave = item.status === 'Sick Leave';
              const isRectified = item.status === 'Rectified';

              return (
                <div
                  key={item.day}
                  onClick={() => setSelectedDay(item.day)}
                  className={`p-2 min-h-16 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50/40'
                      : isSunday
                      ? 'bg-slate-50 border-slate-100 text-slate-400'
                      : isLeave
                      ? 'bg-blue-50/60 border-blue-200'
                      : isRectified
                      ? 'bg-amber-50/50 border-amber-200'
                      : 'bg-white border-slate-200/80 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{item.day}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSunday
                          ? 'bg-slate-300'
                          : isLeave
                          ? 'bg-blue-600'
                          : isRectified
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                    />
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono truncate">
                    {item.shift}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Punch Inspector */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Fingerprint className="w-4 h-4 text-blue-600" />
              Day {currentRecord.day} Sep Biometric Punch
            </h4>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Scheduled Shift:</span>
                <span className="font-semibold text-slate-900">{currentRecord.shift}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Attendance Status:</span>
                <span className="font-semibold text-emerald-600">{currentRecord.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">First In-Punch:</span>
                <span className="font-mono font-bold text-slate-900">{currentRecord.in}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Last Out-Punch:</span>
                <span className="font-mono font-bold text-slate-900">{currentRecord.out}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-200">
                <span className="text-slate-400">Logged Hours:</span>
                <span className="font-mono font-bold text-blue-600">{currentRecord.hours}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
              <p>Biometric Terminal: Gate #2 Turnstile 3</p>
              <p>Geo-Fence: Plant 2 Precision Line (Valid)</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <h5 className="font-bold mb-1 text-slate-800">Shift Rotation Pattern</h5>
            <p className="text-[11px] leading-relaxed">
              Standard 2-week rotation: Week 1 & 2 on Shift A (06:00 – 14:00), Week 3 & 4 on Shift B (14:00 – 22:00). Shift swap requests must be lodged 48 hours prior.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
