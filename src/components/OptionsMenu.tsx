import React, { useEffect, useRef } from 'react';
import {
  CalendarDays,
  ClockAlert,
  Timer,
  Briefcase,
  Activity,
  UtensilsCrossed,
  CalendarCheck2,
  DoorOpen,
  FileCheck2,
  ChevronRight,
  Mic,
  Home,
  Bell,
  User,
  ShieldCheck,
  X
} from 'lucide-react';
import { ServiceId } from '../types';

interface OptionsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: ServiceId) => void;
  onOpenVoiceModal: () => void;
  onOpenProfile: () => void;
  userName?: string;
}

export const OptionsMenu: React.FC<OptionsMenuProps> = ({
  isOpen,
  onClose,
  onSelectService,
  onOpenVoiceModal,
  onOpenProfile,
  userName = 'Muthukrishnan'
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const menuOptions = [
    {
      id: 'leave-application' as ServiceId,
      label: 'Leave Application',
      icon: CalendarDays,
      shortcut: 'Alt+1'
    },
    {
      id: 'attendance-rectification' as ServiceId,
      label: 'Attendance Rectification',
      icon: ClockAlert,
      shortcut: 'Alt+2'
    },
    {
      id: 'permission-slip' as ServiceId,
      label: 'Permission Slip',
      icon: Timer,
      shortcut: 'Alt+3'
    },
    {
      id: 'on-duty-application' as ServiceId,
      label: 'On Duty Application',
      icon: Briefcase,
      shortcut: 'Alt+4'
    },
    {
      id: 'work-efficiency' as ServiceId,
      label: 'Work Efficiency',
      icon: Activity,
      shortcut: 'Alt+5'
    },
    {
      id: 'canteen-token' as ServiceId,
      label: 'Canteen Token Print',
      icon: UtensilsCrossed,
      shortcut: 'Alt+6'
    },
    {
      id: 'my-attendance' as ServiceId,
      label: 'My Attendance',
      icon: CalendarCheck2,
      shortcut: 'Alt+7'
    },
    {
      id: 'out-pass' as ServiceId,
      label: 'Out Pass',
      icon: DoorOpen,
      shortcut: 'Alt+8'
    },
    {
      id: 'extra-hours' as ServiceId,
      label: 'Extra Hours Report / C-Off',
      icon: FileCheck2,
      shortcut: 'Alt+9'
    }
  ];

  return (
    <>
      {/* Invisible Click-away Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-2xs transition-opacity"
        onClick={onClose}
      />

      {/* Styled Dropdown Menu (Directly modeled on the user's reference screenshot) */}
      <div
        ref={menuRef}
        className="fixed top-16 right-4 sm:right-8 z-50 w-72 sm:w-80 bg-[#1c221e] text-[#e1e3df] rounded-2xl shadow-2xl border border-[#2e3731] overflow-hidden animate-in fade-in zoom-in-95 duration-150 select-none font-sans text-xs"
      >
        {/* User Account Tile (Exact match to reference image: Avatar + Muthukrishnan + "Signed in" green badge + >) */}
        <div
          onClick={() => {
            onClose();
            onOpenProfile();
          }}
          className="p-3 mx-2 my-2 rounded-xl bg-[#262f29] hover:bg-[#2e3932] transition-colors cursor-pointer flex items-center justify-between group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#836953] text-white font-bold flex items-center justify-center text-sm shrink-0">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <span className="font-semibold text-white block truncate text-xs">
                {userName}
              </span>
              <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Active Employee
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
              Signed in
            </span>
            <ChevronRight className="w-4 h-4 text-[#8f9690] group-hover:text-white transition-colors" />
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#2a342d] my-1" />

        {/* Main 9 Options List */}
        <div className="py-1 max-h-[55vh] overflow-y-auto divide-y divide-[#262f29]/40">
          {menuOptions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onClose();
                  onSelectService(item.id);
                }}
                className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#29322c] active:bg-[#323d36] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 text-[#9aa29b] group-hover:text-white transition-colors shrink-0" />
                  <span className="font-medium text-[#d9deda] group-hover:text-white truncate">
                    {item.label}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <span className="text-[10px] text-[#6b756d] font-mono group-hover:text-[#9aa29b]">
                    {item.shortcut}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#6b756d] group-hover:text-white transition-colors" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="h-px bg-[#2a342d] my-1" />

        {/* Bottom Quick Tools */}
        <div className="p-1.5 space-y-0.5 bg-[#171c19]">
          <button
            onClick={() => {
              onClose();
              onOpenVoiceModal();
            }}
            className="w-full px-3 py-2 flex items-center justify-between rounded-lg hover:bg-[#26302a] text-[#b4bcb6] hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Mic className="w-3.5 h-3.5 text-blue-400" />
              <span>AI Voice Assistant</span>
            </div>
            <span className="text-[10px] text-blue-400 font-medium">Say command</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectService('dashboard');
            }}
            className="w-full px-3 py-2 flex items-center justify-between rounded-lg hover:bg-[#26302a] text-[#b4bcb6] hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Home className="w-3.5 h-3.5 text-slate-400" />
              <span>Go to Dashboard</span>
            </div>
            <span className="text-[10px] text-[#6b756d]">Home</span>
          </button>
        </div>
      </div>
    </>
  );
};
