import { ServiceId, VoiceCommandResult } from '../types';
import { sanitizeTranscript } from './audioNoiseCancellation';

interface IntentRule {
  serviceId: ServiceId;
  title: string;
  command: string;
  keywords: string[];
  patterns: RegExp[];
}

export const DASHBOARD_COMMANDS: { command: string; serviceId: ServiceId }[] = [
  { command: 'Open Leave Application', serviceId: 'leave-application' },
  { command: 'Open On Duty Application', serviceId: 'on-duty-application' },
  { command: 'Open Attendance Rectification', serviceId: 'attendance-rectification' },
  { command: 'Open Permission Slip', serviceId: 'permission-slip' },
  { command: 'Open Work Efficiency', serviceId: 'work-efficiency' },
  { command: 'Open Canteen Token Print', serviceId: 'canteen-token' },
  { command: 'Open My Attendance', serviceId: 'my-attendance' },
  { command: 'Open Out Pass', serviceId: 'out-pass' },
  { command: 'Open Extra Hours Report', serviceId: 'extra-hours' }
];

const INTENT_RULES: IntentRule[] = [
  {
    serviceId: 'dashboard',
    title: 'Dashboard',
    command: 'Go to Dashboard',
    keywords: ['dashboard', 'home', 'main menu'],
    patterns: [/dashboard/i, /home/i, /main\s+menu/i]
  },
  {
    serviceId: 'leave-application',
    title: 'Leave Application',
    command: 'Open Leave Application',
    keywords: ['leave', 'vacation', 'sick leave', 'casual leave'],
    patterns: [/leave/i, /vacation/i]
  },
  {
    serviceId: 'on-duty-application',
    title: 'On Duty Application',
    command: 'Open On Duty Application',
    keywords: ['on duty', 'outdoor duty', 'vendor visit', 'client plant', 'client visit'],
    patterns: [/on\s*duty/i, /outdoor/i, /outside/i, /vendor\s+visit/i, /client/i]
  },
  {
    serviceId: 'attendance-rectification',
    title: 'Attendance Rectification',
    command: 'Open Attendance Rectification',
    keywords: ['rectification', 'missed punch', 'regularize', 'regularisation', 'forgot to swipe'],
    patterns: [/rectif/i, /missed\s+punch/i, /regular/i, /punch/i]
  },
  {
    serviceId: 'permission-slip',
    title: 'Permission Slip',
    command: 'Open Permission Slip',
    keywords: ['permission', 'permission slip', 'short permission'],
    patterns: [/permission/i, /short\s+leave/i]
  },
  {
    serviceId: 'work-efficiency',
    title: 'Work Efficiency',
    command: 'Open Work Efficiency',
    keywords: ['efficiency', 'oee', 'cycle time', 'quality'],
    patterns: [/efficiency/i, /oee/i, /cycle\s+time/i]
  },
  {
    serviceId: 'canteen-token',
    title: 'Canteen Token Print',
    command: 'Open Canteen Token Print',
    keywords: ['canteen', 'token', 'meal', 'lunch', 'breakfast', 'dinner'],
    patterns: [/canteen/i, /token/i, /meal/i, /lunch/i, /breakfast/i, /dinner/i]
  },
  {
    serviceId: 'my-attendance',
    title: 'My Attendance',
    command: 'Open My Attendance',
    keywords: ['my attendance', 'attendance', 'calendar', 'swipes'],
    patterns: [/attendance/i, /calendar/i]
  },
  {
    serviceId: 'out-pass',
    title: 'Out Pass',
    command: 'Open Out Pass',
    keywords: ['out pass', 'gate pass', 'exit pass'],
    patterns: [/out\s*pass/i, /gate\s*pass/i, /exit/i]
  },
  {
    serviceId: 'extra-hours',
    title: 'Extra Hours Report',
    command: 'Open Extra Hours Report',
    keywords: ['extra hours', 'overtime', 'c off', 'compensatory off'],
    patterns: [/extra\s+hours/i, /overtime/i, /c[\s-]?off/i]
  }
];

export function parseVoiceIntent(rawTranscript: string): VoiceCommandResult {
  const sanitized = sanitizeTranscript(rawTranscript);
  const cleaned = sanitized || rawTranscript.trim().toLowerCase();

  for (const rule of INTENT_RULES) {
    for (const pattern of rule.patterns) {
      if (pattern.test(cleaned)) {
        return {
          serviceId: rule.serviceId,
          matchedText: rule.command,
          confidence: 0.95,
          spokenFeedback: rule.command
        };
      }
    }
  }

  for (const rule of INTENT_RULES) {
    for (const kw of rule.keywords) {
      if (cleaned.includes(kw)) {
        return {
          serviceId: rule.serviceId,
          matchedText: rule.command,
          confidence: 0.85,
          spokenFeedback: rule.command
        };
      }
    }
  }

  return {
    serviceId: 'dashboard',
    matchedText: rawTranscript,
    confidence: 0.5,
    spokenFeedback: 'Go to Dashboard'
  };
}
