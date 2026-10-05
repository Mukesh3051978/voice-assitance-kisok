import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { parseVoiceIntent, DASHBOARD_COMMANDS } from '../utils/voiceRecognition';
import { ServiceId } from '../types';
import { useMicrophone } from '../hooks/useMicrophone';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (serviceId: ServiceId) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [userCommand, setUserCommand] = useState<string | null>(null);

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

  useEffect(() => {
    if (!isOpen) {
      stopListening();
      setUserCommand(null);
      return;
    }

    startListening();

    return () => {
      stopListening();
    };
  }, [isOpen, startListening, stopListening]);

  const handleCommand = (rawText: string) => {
    stopListening();
    const result = parseVoiceIntent(rawText);
    setUserCommand(result.matchedText);

    // Open matching page shortly after displaying recognized command
    setTimeout(() => {
      onClose();
      onNavigate(result.serviceId);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-assistant-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <h2 id="voice-assistant-title" className="text-sm font-bold text-slate-900">
              Voice Assistant
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              User Voice Focused
            </span>
            {isNoiseCancellationActive && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Background Voices Muted
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Central Stage */}
        <div className="p-8 text-center flex flex-col items-center justify-center">
          {/* Microphone */}
          <button
            onClick={isListening ? stopListening : startListening}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer mb-5 ${
              micError 
                ? 'bg-red-50 text-red-500 ring-4 ring-red-100'
                : isListening
                ? 'bg-blue-600 text-white ring-8 ring-blue-100 scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600'
            }`}
            title={micError ? 'Microphone Error' : isListening ? 'Listening' : 'Click to Speak'}
          >
            {micError ? (
              <MicOff className="w-9 h-9" />
            ) : (
              <Mic className={`w-9 h-9 ${isListening ? 'animate-pulse' : ''}`} />
            )}
          </button>

          {micError && (
            <div className="mb-4 text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-200">
              {micError}
            </div>
          )}

          {/* System Prompt: "Say what you want to open" */}
          <div className="mb-6">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              SYSTEM:
            </span>
            <p className="text-lg font-bold text-slate-900">
              "Say what you want to open"
            </p>
          </div>

          {/* User Recognized Command */}
          {userCommand && (
            <div className="w-full max-w-sm bg-blue-50 border border-blue-200 rounded-xl p-3.5 mb-6 text-center animate-in fade-in duration-150">
              <span className="text-xs font-bold text-blue-500 uppercase tracking-wider block mb-0.5">
                USER:
              </span>
              <p className="text-base font-bold text-blue-900">
                "{userCommand}"
              </p>
            </div>
          )}

          {/* Quick Click Commands (Following exact requested list) */}
          <div className="w-full text-left pt-4 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400 block mb-2.5">
              Or select an option:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1">
              {DASHBOARD_COMMANDS.map((item) => (
                <button
                  key={item.command}
                  onClick={() => handleCommand(item.command)}
                  className="flex items-center justify-between p-2 text-xs font-medium rounded-lg text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left cursor-pointer"
                >
                  <span className="truncate">{item.command}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
