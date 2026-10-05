import React, { useState } from 'react';
import { ServiceId } from './types';
import { CURRENT_EMPLOYEE, INITIAL_NOTIFICATIONS } from './data/mockData';
import { Header } from './components/Header';
import { DashboardGrid } from './components/DashboardGrid';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';

// Dedicated Service Views
import { LeaveApplicationView } from './components/services/LeaveApplicationView';
import { AttendanceRectificationView } from './components/services/AttendanceRectificationView';
import { PermissionSlipView } from './components/services/PermissionSlipView';
import { OnDutyApplicationView } from './components/services/OnDutyApplicationView';
import { WorkEfficiencyView } from './components/services/WorkEfficiencyView';
import { CanteenTokenView } from './components/services/CanteenTokenView';
import { MyAttendanceView } from './components/services/MyAttendanceView';
import { OutPassView } from './components/services/OutPassView';
import { ExtraHoursView } from './components/services/ExtraHoursView';

export default function App() {
  const [currentView, setCurrentView] = useState<ServiceId>('dashboard');
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isOptionsMenuOpen, setIsOptionsMenuOpen] = useState(false);
  const [voicePrefillData, setVoicePrefillData] = useState<Record<string, any> | undefined>(undefined);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const handleNavigate = (serviceId: ServiceId, prefill?: Record<string, any>) => {
    setCurrentView(serviceId);
    setVoicePrefillData(prefill);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Top Header */}
      <Header
        currentView={currentView}
        onNavigateHome={() => setCurrentView('dashboard')}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
        onNavigateToService={(id) => handleNavigate(id)}
        employee={CURRENT_EMPLOYEE}
        notifications={notifications}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        isOptionsMenuOpen={isOptionsMenuOpen}
        setIsOptionsMenuOpen={setIsOptionsMenuOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && (
          <DashboardGrid
            onSelectService={(serviceId) => handleNavigate(serviceId)}
            onOpenVoiceModalForService={() => setIsVoiceModalOpen(true)}
          />
        )}

        {currentView === 'leave-application' && (
          <LeaveApplicationView
            onBack={() => setCurrentView('dashboard')}
            prefillData={voicePrefillData}
          />
        )}

        {currentView === 'attendance-rectification' && (
          <AttendanceRectificationView
            onBack={() => setCurrentView('dashboard')}
            prefillData={voicePrefillData}
          />
        )}

        {currentView === 'permission-slip' && (
          <PermissionSlipView
            onBack={() => setCurrentView('dashboard')}
            prefillData={voicePrefillData}
          />
        )}

        {currentView === 'on-duty-application' && (
          <OnDutyApplicationView
            onBack={() => setCurrentView('dashboard')}
            prefillData={voicePrefillData}
          />
        )}

        {currentView === 'work-efficiency' && (
          <WorkEfficiencyView
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'canteen-token' && (
          <CanteenTokenView
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'my-attendance' && (
          <MyAttendanceView
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'out-pass' && (
          <OutPassView
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'extra-hours' && (
          <ExtraHoursView
            onBack={() => setCurrentView('dashboard')}
            prefillData={voicePrefillData}
            onApplyForCOffLeave={() => handleNavigate('leave-application', { leaveType: 'Compensatory Off (C-Off)' })}
          />
        )}
      </main>

      {/* AI Voice Assistant Overlay / Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onNavigate={(serviceId: ServiceId) => handleNavigate(serviceId)}
      />

      {/* Enterprise Portal Footer */}
      <footer className="mt-auto bg-white border-t border-slate-200/80 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Apex Dynamics</span>
            <span aria-hidden="true">·</span>
            <span>Enterprise Employee Self-Service (ESS) v3.4</span>
            <span aria-hidden="true">·</span>
            <span>Plant Unit 2 Complex</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Security Gate: Ext 101</span>
            <span aria-hidden="true">·</span>
            <span>HR Helpdesk: Ext 402</span>
            <span aria-hidden="true">·</span>
            <span>Canteen Desk: Ext 205</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
