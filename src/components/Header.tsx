import React, { useState } from 'react';
import { Mic, Bell, Sparkles, Building, ChevronRight, Home, MoreVertical } from 'lucide-react';
import { EmployeeProfile, NotificationItem, ServiceId } from '../types';
import { NotificationDrawer } from './NotificationDrawer';
import { ProfileModal } from './ProfileModal';
import { OptionsMenu } from './OptionsMenu';
import { LEAVE_BALANCE } from '../data/mockData';

interface HeaderProps {
  currentView: ServiceId;
  onNavigateHome: () => void;
  onOpenVoiceModal: () => void;
  onNavigateToService: (id: ServiceId) => void;
  employee: EmployeeProfile;
  notifications: NotificationItem[];
  onMarkAllNotificationsRead: () => void;
  isOptionsMenuOpen: boolean;
  setIsOptionsMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigateHome,
  onOpenVoiceModal,
  onNavigateToService,
  employee,
  notifications,
  onMarkAllNotificationsRead,
  isOptionsMenuOpen,
  setIsOptionsMenuOpen
}) => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getViewTitle = (viewId: ServiceId) => {
    switch (viewId) {
      case 'leave-application':
        return 'Leave Application';
      case 'attendance-rectification':
        return 'Attendance Rectification';
      case 'permission-slip':
        return 'Permission Slip';
      case 'on-duty-application':
        return 'On Duty Application';
      case 'work-efficiency':
        return 'Work Efficiency';
      case 'canteen-token':
        return 'Canteen Token Print';
      case 'my-attendance':
        return 'My Attendance';
      case 'out-pass':
        return 'Out Pass';
      case 'extra-hours':
        return 'Extra Hours Report / C-Off';
      default:
        return 'Unified Portal';
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Brand & Header Title */}
            <div className="flex items-center gap-4">
              <div 
                onClick={onNavigateHome}
                className="cursor-pointer flex items-center gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/25 group-hover:bg-blue-700 transition-colors">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900 tracking-tight leading-none group-hover:text-blue-600 transition-colors">
                      Employee Self-Service
                    </span>
                    <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 rounded">
                      APEX ESS
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-normal">
                    Everything you need, in one place
                  </p>
                </div>
              </div>

              {/* Breadcrumb if inside a service view */}
              {currentView !== 'dashboard' && (
                <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-200 text-xs">
                  <button 
                    onClick={onNavigateHome}
                    className="flex items-center gap-1 text-slate-500 hover:text-blue-600 font-medium transition-colors"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Dashboard</span>
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                    {getViewTitle(currentView)}
                  </span>
                </div>
              )}
            </div>

            {/* Right: Actions, Notifications, Profile */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              {/* Notifications Trigger */}
              <div className="relative">
                <button
                  onClick={() => setIsNotifOpen(!isNotifOpen)}
                  className="relative p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <NotificationDrawer
                  isOpen={isNotifOpen}
                  onClose={() => setIsNotifOpen(false)}
                  notifications={notifications}
                  onMarkAllRead={onMarkAllNotificationsRead}
                  onSelectNotification={(serviceId) => {
                    if (serviceId) onNavigateToService(serviceId);
                  }}
                />
              </div>

              {/* Employee Profile Pill */}
              <button
                onClick={() => setIsProfileOpen(true)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200/90 hover:border-blue-300 hover:bg-slate-50 transition-all text-left cursor-pointer"
                title="View Employee Profile"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-semibold flex items-center justify-center text-xs">
                  M
                </div>
                <div className="hidden md:block leading-tight">
                  <span className="text-xs font-semibold text-slate-900 block truncate max-w-[120px]">
                    Muthukrishnan
                  </span>
                  <span className="text-[11px] text-emerald-600 font-medium block">
                    Signed in
                  </span>
                </div>
              </button>

              {/* 3-Dots Options Menu Trigger (Exact match to user reference example) */}
              <button
                onClick={() => setIsOptionsMenuOpen(!isOptionsMenuOpen)}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  isOptionsMenuOpen
                    ? 'bg-slate-900 text-white shadow-sm ring-2 ring-slate-900/20'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title="Options Menu"
                aria-label="More Options"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Options Menu (Dropdown / Slide-out side menu matching reference screenshot) */}
      <OptionsMenu
        isOpen={isOptionsMenuOpen}
        onClose={() => setIsOptionsMenuOpen(false)}
        onSelectService={(id) => onNavigateToService(id)}
        onOpenVoiceModal={onOpenVoiceModal}
        onOpenProfile={() => setIsProfileOpen(true)}
        userName="Muthukrishnan"
      />

      {/* Profile Details Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        employee={employee}
        leaveBalance={LEAVE_BALANCE}
      />
    </>
  );
};
