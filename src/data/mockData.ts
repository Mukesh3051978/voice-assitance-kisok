import { EmployeeProfile, LeaveBalance, NotificationItem, ServiceCardInfo } from '../types';

export const CURRENT_EMPLOYEE: EmployeeProfile = {
  empId: 'EMP-84029',
  name: 'Muthukrishnan',
  role: 'Senior Production Engineer',
  department: 'Precision CNC & Machining',
  unit: 'Plant Unit 2 — Heavy Fabrication Line',
  plantLocation: 'Apex Dynamics Manufacturing Complex, Sector 4',
  shift: 'Shift A (06:00 AM – 02:00 PM)',
  reportingManager: 'V. Sundaram (General Manager - Operations)',
  email: 'muthukrishnanr2006@gmail.com',
  phone: '+91 98401 23891',
  joiningDate: '12 March 2021',
  bloodGroup: 'B+ Positive',
  biometricId: 'BIO-29402'
};

export const LEAVE_BALANCE: LeaveBalance = {
  casual: { available: 5, total: 10, booked: 5 },
  sick: { available: 7, total: 8, booked: 1 },
  earned: { available: 14, total: 18, booked: 4 },
  compensatory: { available: 2.5, total: 3.5, booked: 1 }
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Attendance Regularized',
    message: 'Your punch regularisation for 26th Sep (Shift A In-punch 06:02 AM) was approved by V. Sundaram.',
    timestamp: '10 mins ago',
    read: false,
    category: 'attendance',
    serviceId: 'attendance-rectification'
  },
  {
    id: 'notif-2',
    title: 'Canteen Lunch Window Open',
    message: 'Lunch service active at Dining Hall B until 01:45 PM. Digital QR token generated.',
    timestamp: '45 mins ago',
    read: false,
    category: 'canteen',
    serviceId: 'canteen-token'
  },
  {
    id: 'notif-3',
    title: 'Security Gate Pass Verified',
    message: 'Out Pass #OP-9218 for Vendor Transit was scanned at Gate #2 at 11:20 AM.',
    timestamp: '2 hours ago',
    read: true,
    category: 'gate',
    serviceId: 'out-pass'
  },
  {
    id: 'notif-4',
    title: 'Shift Overtime Credited',
    message: '3.0 hours extra duty on CNC Line 3 added to your C-Off ledger.',
    timestamp: 'Yesterday',
    read: true,
    category: 'leave',
    serviceId: 'extra-hours'
  }
];

export const SERVICE_CARDS: ServiceCardInfo[] = [
  {
    id: 'leave-application',
    title: 'Leave Application',
    tagline: 'Casual, Sick, Earned & Emergency',
    description: 'Apply for scheduled or emergency absence with multi-tier supervisor workflow and leave ledger check.',
    category: 'Leave & Attendance',
    badge: {
      text: '28.5 Days Balance',
      variant: 'blue'
    },
    iconName: 'CalendarDays',
    voiceSample: '"Open Leave Application"',
    quickActions: [
      { label: 'Manual Form', actionKey: 'manual' },
      { label: 'Voice Apply', actionKey: 'voice' }
    ]
  },
  {
    id: 'attendance-rectification',
    title: 'Attendance Rectification',
    tagline: 'Missed punches & biometric regularization',
    description: 'Regularize missed turnstile swipes, biometric sensor faults, late check-ins, or plant machine delays.',
    category: 'Leave & Attendance',
    badge: {
      text: '1 Pending Action',
      variant: 'amber'
    },
    iconName: 'ClockAlert',
    voiceSample: '"Open Attendance Rectification"',
    quickActions: [
      { label: 'Regularize Now' }
    ]
  },
  {
    id: 'permission-slip',
    title: 'Permission Slip',
    tagline: '1 – 2 hours personal or official exit',
    description: 'Obtain digital gate clearance for short mid-shift departures without docking full-day leave quotas.',
    category: 'Leave & Attendance',
    badge: {
      text: '2 Hrs / Month Limit',
      variant: 'indigo'
    },
    iconName: 'Timer',
    voiceSample: '"Open Permission Slip"',
    quickActions: [
      { label: 'Request Slip' }
    ]
  },
  {
    id: 'on-duty-application',
    title: 'On Duty Application',
    tagline: 'Outdoor duty, customer plants & vendors',
    description: 'Log official vendor site visits, field trials, assembly installations, and external client deployment.',
    category: 'Workplace & Operations',
    badge: {
      text: 'Client Visit / OD',
      variant: 'purple'
    },
    iconName: 'Briefcase',
    voiceSample: '"Open On Duty Application"',
    quickActions: [
      { label: 'File OD Slip' }
    ]
  },
  {
    id: 'work-efficiency',
    title: 'Work Efficiency',
    tagline: 'Daily OEE, line cycle time & quality',
    description: 'Monitor real-time manufacturing OEE performance, cycle times, downtime pareto, and shift output targets.',
    category: 'Workplace & Operations',
    badge: {
      text: '94.2% OEE Score',
      variant: 'emerald'
    },
    iconName: 'Activity',
    voiceSample: '"Open Work Efficiency"',
    quickActions: [
      { label: 'View Metrics' }
    ]
  },
  {
    id: 'canteen-token',
    title: 'Canteen Token Print',
    tagline: 'Subsidized breakfast, lunch & dinner',
    description: 'Generate high-speed scannable QR meal coupons for company cafeteria turnstiles and meal counters.',
    category: 'Amenities & Security',
    badge: {
      text: 'Lunch Token Active',
      variant: 'blue'
    },
    iconName: 'UtensilsCrossed',
    voiceSample: '"Open Canteen Token Print"',
    quickActions: [
      { label: 'Print QR Token' }
    ]
  },
  {
    id: 'my-attendance',
    title: 'My Attendance',
    tagline: 'Monthly calendar, swipe logs & shifts',
    description: 'Inspect full punch-in / punch-out biometric records, Shift A/B/C rotation schedules, and overtime hours.',
    category: 'Leave & Attendance',
    badge: {
      text: '96.4% Monthly Present',
      variant: 'slate'
    },
    iconName: 'CalendarCheck2',
    voiceSample: '"Open My Attendance"',
    quickActions: [
      { label: 'View Calendar' }
    ]
  },
  {
    id: 'out-pass',
    title: 'Out Pass',
    tagline: 'Factory security gate digital pass',
    description: 'Generate instant authorized security exit passes for personal emergencies, training, or official outdoor transit.',
    category: 'Amenities & Security',
    badge: {
      text: 'Security Gate Approval',
      variant: 'emerald'
    },
    iconName: 'DoorOpen',
    voiceSample: '"Open Out Pass"',
    quickActions: [
      { label: 'Issue Gate Pass' }
    ]
  },
  {
    id: 'extra-hours',
    title: 'Extra Hours Report / C-Off',
    tagline: 'Overtime tracking & compensatory off',
    description: 'Track plant overtime shift logs, calculate compensation rates, and convert weekend hours into C-Off credits.',
    category: 'Workplace & Operations',
    badge: {
      text: '2.5 Days C-Off Bal',
      variant: 'indigo'
    },
    iconName: 'FileCheck2',
    voiceSample: '"Open Extra Hours Report"',
    quickActions: [
      { label: 'Claim C-Off' }
    ]
  }
];
