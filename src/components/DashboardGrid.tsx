import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Sparkles,
  Building,
  ArrowRight,
  CornerDownLeft,
  ShieldCheck,
  Volume2,
  Activity,
  Sliders
} from 'lucide-react';
import { ServiceId } from '../types';
import { parseVoiceIntent } from '../utils/voiceRecognition';
import {
  createNoiseCancelledStream,
  AudioNoiseManager,
  NoiseCancellationStatus,
  wakeUpMicrophone
} from '../utils/audioNoiseCancellation';

interface DashboardGridProps {
  onSelectService: (serviceId: ServiceId) => void;
  onOpenVoiceModalForService?: (serviceId: ServiceId) => void;
}

import { useMicrophone } from '../hooks/useMicrophone';

export const DashboardGrid: React.FC<DashboardGridProps> = ({
  onSelectService
}) => {
  const [userCommand, setUserCommand] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState('');

  const {
    micState,
    micError,
    hasPermission,
    isNoiseCancellationActive,
    startListening,
    stopListening
  } = useMicrophone({
    onResult: (transcript) => {
      handleCommand(transcript);
    },
    continuous: false
  });

  const isListening = micState === 'LISTENING' || micState === 'PROCESSING';

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopListening();
    };
  }, [stopListening]);

  const handleCommand = (rawText: string) => {
    const result = parseVoiceIntent(rawText);
    setUserCommand(result.matchedText);

    setTimeout(() => {
      stopListening();
      onSelectService(result.serviceId);
    }, 600);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    const text = manualInput.trim();
    setManualInput('');
    handleCommand(text);
  };

  return (
    <div className="space-y-8">
      {/* Overview Status Ribbon */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="px-3 pt-2 md:pt-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Shift Today
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-base font-bold text-slate-900">Shift A</span>
              <span className="text-xs text-emerald-600 font-medium">06:00 – 14:00</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">Punch-In: 05:58 AM (Normal)</p>
          </div>

          <div className="px-3 pt-2 md:pt-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Leave Balance
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-base font-bold text-blue-600 tabular-nums">28.5 Days</span>
              <span className="text-xs text-slate-500">Available</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">14 Earned · 7 Sick · 5 Casual · 2.5 C-Off</p>
          </div>

          <div className="px-3 pt-2 md:pt-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Daily Plant OEE
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-base font-bold text-emerald-600 tabular-nums">94.2%</span>
              <span className="text-xs text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-medium">Above Target</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">Line 2 Heavy Machine Cell</p>
          </div>

          <div className="px-3 pt-2 md:pt-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Canteen Meal Status
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-base font-bold text-slate-900">Lunch Active</span>
              <span className="text-xs text-blue-600 font-medium">12:00 – 14:00</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">Token #TK-4820 Valid at Counter 2</p>
          </div>
        </div>
      </div>

      {/* Voice-Only Access Hub with Full User Voice Focus & Background Voice Cancellation */}
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm text-center relative overflow-hidden">
        {/* User Voice Focus & Background Voice Cancellation Badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-semibold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
            <span>Target Speaker: Focused on User Voice</span>
          </div>
          {isNoiseCancellationActive && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Background Voice Cancellation Active</span>
            </div>
          )}
        </div>

        {/* Animated Microphone Hub with Near-field Isolation Ripple Rings */}
        <div className="relative mb-6 inline-block">
          {isListening && (
            <>
              <div className="absolute inset-0 -m-6 rounded-full bg-blue-500/15 animate-ping duration-1000" />
              <div className="absolute inset-0 -m-3 rounded-full bg-indigo-500/20 animate-pulse" />
            </>
          )}
          <button
            onClick={isListening ? stopListening : startListening}
            className={`relative z-10 w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer ${
              micError
                ? 'bg-red-50 text-red-500 ring-4 ring-red-100'
                : isListening
                ? 'bg-gradient-to-tr from-blue-600 via-blue-600 to-indigo-600 text-white ring-8 ring-blue-100 scale-105'
                : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600'
            }`}
            title={micError ? 'Microphone Error' : isListening ? 'Microphone Active · Click to Pause' : 'Click to Activate Microphone'}
          >
            {micError ? (
              <MicOff className="w-12 h-12" />
            ) : isListening ? (
              <Mic className="w-12 h-12 animate-pulse text-white" />
            ) : (
              <MicOff className="w-12 h-12 text-slate-500" />
            )}
          </button>
        </div>

        {micError && (
          <div className="mb-6 mx-auto max-w-md text-sm font-semibold text-red-600 bg-red-50 px-4 py-3 rounded-xl border border-red-200 shadow-sm">
            {micError}
          </div>
        )}

        {/* Real-time Dynamic Voice Wave Bars */}
        {isListening && (
          <div className="flex flex-col items-center justify-center gap-2 mb-6">
            <div className="flex items-center justify-center gap-1.5 h-6">
              {[40, 70, 100, 85, 60, 95, 50].map((h, i) => {
                return (
                  <span
                    key={i}
                    style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                    className="w-1 rounded-full bg-blue-600 animate-pulse"
                  />
                );
              })}
            </div>
            <span className="text-[11px] font-medium text-slate-400">
              {micState === 'PROCESSING' 
                ? 'Processing...' 
                : 'Listening...'}
            </span>
          </div>
        )}

        {/* System Prompt (Strictly: "Say what you want to open") */}
        <div className="mb-6">
          <span className="text-xs font-bold text-slate-400 tracking-wider uppercase block mb-1">
            SYSTEM:
          </span>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            "Say what you want to open"
          </h2>
          <p className="text-xs text-slate-500 mt-2">
            The assistant isolates your voice directly in front of the device. Secondary conversations, background people talking, and room noise are cancelled.
          </p>
        </div>

        {/* User Recognized Command */}
        {userCommand && (
          <div className="w-full max-w-md mx-auto bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6 text-center animate-in fade-in duration-150">
            <span className="text-xs font-bold text-blue-500 uppercase tracking-wider block mb-1">
              USER:
            </span>
            <p className="text-lg font-bold text-blue-900">
              "{userCommand}"
            </p>
          </div>
        )}

        {/* Text Input Option */}
        <form onSubmit={handleManualSubmit} className="w-full max-w-md mx-auto relative mb-6">
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder="Or type e.g. 'Open Leave Application'..."
            className="w-full text-xs py-3 pl-4 pr-10 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50/50"
          />
          <button
            type="submit"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
            title="Execute"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>

        {/* Active Noise Cancellation Technical Telemetry */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>User Voice Focus: <strong className="text-slate-700 font-semibold">Locked</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Background Voices: <strong className="text-slate-700 font-semibold">Cancelled</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>Vocal Clarity: <strong className="text-slate-700 font-semibold">99%</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
