import React, { useState } from 'react';
import {
  ArrowLeft,
  Activity,
  Gauge,
  TrendingUp,
  Clock,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Download,
  Filter
} from 'lucide-react';

interface WorkEfficiencyViewProps {
  onBack: () => void;
}

export const WorkEfficiencyView: React.FC<WorkEfficiencyViewProps> = ({ onBack }) => {
  const [activeShift, setActiveShift] = useState<'Shift A' | 'Shift B' | 'Shift C'>('Shift A');
  const [selectedCell, setSelectedCell] = useState('Cell #2 — Heavy CNC Spindle Line');

  const hourlyProduction = [
    { hour: '06:00 – 07:00', target: 45, actual: 44, efficiency: 97.7, status: 'Normal' },
    { hour: '07:00 – 08:00', target: 45, actual: 46, efficiency: 102.2, status: 'Above Target' },
    { hour: '08:00 – 09:00', target: 45, actual: 43, efficiency: 95.5, status: 'Normal' },
    { hour: '09:00 – 10:00', target: 45, actual: 41, efficiency: 91.1, status: 'Tool Change' },
    { hour: '10:00 – 11:00', target: 45, actual: 45, efficiency: 100.0, status: 'Normal' },
    { hour: '11:00 – 12:00', target: 45, actual: 46, efficiency: 102.2, status: 'Above Target' },
    { hour: '12:00 – 13:00', target: 45, actual: 44, efficiency: 97.7, status: 'Normal' },
    { hour: '13:00 – 14:00', target: 45, actual: 45, efficiency: 100.0, status: 'Target Met' }
  ];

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
              Work Efficiency & Line OEE
            </h1>
            <p className="text-xs text-slate-500">
              Real-time plant line cycle times, Overall Equipment Effectiveness (OEE) and production quality metrics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('Exporting Shift Production & OEE Audit Report (PDF)...')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Shift PDF</span>
          </button>
          <button
            onClick={onBack}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* Primary OEE Triad & Aggregate Score */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Composite OEE */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-950 text-white shadow-md relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
              Shift OEE Score
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500 text-white">
              Target: 85%
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight font-mono tabular-nums text-white">
              94.2%
            </span>
            <span className="text-xs text-emerald-300 font-semibold">+2.8% vs last shift</span>
          </div>
          <p className="text-[11px] text-blue-200 mt-2">
            World-class manufacturing baseline attained on Line 2
          </p>
        </div>

        {/* Availability */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">1. Availability</span>
            <span className="text-xs font-bold text-slate-700">Uptime</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-900 font-mono tabular-nums">96.4%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3">
            <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '96.4%' }} />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Planned: 480m · Breakdown: 17m</p>
        </div>

        {/* Performance */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">2. Performance</span>
            <span className="text-xs font-bold text-slate-700">Cycle Speed</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-900 font-mono tabular-nums">98.5%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3">
            <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: '98.5%' }} />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Target Cycle: 42s · Actual: 38.6s</p>
        </div>

        {/* Quality */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">3. Quality Rate</span>
            <span className="text-xs font-bold text-slate-700">Zero Defect</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-emerald-600 font-mono tabular-nums">99.2%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3">
            <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: '99.2%' }} />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">354 Passed · 3 Rework · 0 Scrap</p>
        </div>
      </div>

      {/* Production Breakdown & Live Shift Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Production Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Shift Hourly Output Log
              </h3>
              <p className="text-xs text-slate-500">
                Line 2 Machining Station · Operator: Rajesh Kumar (EMP-84029)
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['Shift A', 'Shift B', 'Shift C'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveShift(s)}
                  className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                    activeShift === s
                      ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                  <th className="py-2.5 px-3">Hour Window</th>
                  <th className="py-2.5 px-3 text-right">Target</th>
                  <th className="py-2.5 px-3 text-right">Actual Output</th>
                  <th className="py-2.5 px-3 text-right">Efficiency</th>
                  <th className="py-2.5 px-3 text-right">Condition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {hourlyProduction.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-sans font-medium text-slate-800">
                      {row.hour}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-500">{row.target} pcs</td>
                    <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                      {row.actual} pcs
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span
                        className={`font-semibold ${
                          row.efficiency >= 100
                            ? 'text-emerald-600'
                            : row.efficiency >= 95
                            ? 'text-blue-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {row.efficiency.toFixed(1)}%
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-sans">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          row.status === 'Above Target' || row.status === 'Target Met'
                            ? 'bg-emerald-50 text-emerald-700'
                            : row.status === 'Tool Change'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Total Shift Production: <strong className="text-slate-900 font-mono">354 / 360 Units (98.3%)</strong></span>
            <span className="text-emerald-600 font-semibold">Bonus Incentive Tier 1 Eligible</span>
          </div>
        </div>

        {/* Quality Defect Breakdown & Machine State */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-blue-600" />
              Machine Station Diagnostics
            </h4>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-slate-400 block text-[11px]">CNC Spindle Speed</span>
                <span className="text-sm font-bold text-slate-800 font-mono">8,450 RPM (Nominal)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-slate-400 block text-[11px]">Coolant Pressure & Temp</span>
                <span className="text-sm font-bold text-slate-800 font-mono">4.2 Bar · 21.4°C</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-slate-400 block text-[11px]">Carbide Tool Life Remaining</span>
                <span className="text-sm font-bold text-emerald-600 font-mono">74% (Scheduled swap in 6h)</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <h5 className="font-bold flex items-center gap-1.5 mb-1 text-slate-800">
              <TrendingUp className="w-4 h-4 text-blue-600" /> Continuous Improvement (Kaizen)
            </h5>
            <p className="text-[11px] leading-relaxed">
              Cycle time optimization achieved 3.4 seconds savings per component by adjusting tool plunge rates, adding 28 parts per shift.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
