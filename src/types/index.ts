export type ServiceId =
  | 'dashboard'
  | 'leave-application'
  | 'attendance-rectification'
  | 'permission-slip'
  | 'on-duty-application'
  | 'work-efficiency'
  | 'canteen-token'
  | 'my-attendance'
  | 'out-pass'
  | 'extra-hours';

export interface ServiceCardInfo {
  id: ServiceId;
  title: string;
  tagline: string;
  description: string;
  category: 'Leave & Attendance' | 'Workplace & Operations' | 'Amenities & Security';
  badge: {
    text: string;
    variant: 'blue' | 'emerald' | 'amber' | 'indigo' | 'purple' | 'slate';
  };
  iconName: string;
  voiceSample: string;
  quickActions?: {
    label: string;
    actionKey?: string;
  }[];
}

export interface EmployeeProfile {
  empId: string;
  name: string;
  role: string;
  department: string;
  unit: string;
  plantLocation: string;
  shift: string;
  reportingManager: string;
  email: string;
  phone: string;
  joiningDate: string;
  bloodGroup: string;
  biometricId: string;
  avatarUrl?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: 'leave' | 'attendance' | 'canteen' | 'gate' | 'general';
  serviceId?: ServiceId;
}

export interface LeaveBalance {
  casual: { available: number; total: number; booked: number };
  sick: { available: number; total: number; booked: number };
  earned: { available: number; total: number; booked: number };
  compensatory: { available: number; total: number; booked: number };
}

export interface VoiceCommandResult {
  serviceId: ServiceId;
  matchedText: string;
  confidence: number;
  spokenFeedback: string;
  prefillData?: Record<string, any>;
}
