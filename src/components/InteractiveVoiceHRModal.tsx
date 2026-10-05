import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Volume2, ShieldCheck, Send, Check } from 'lucide-react';
import { sanitizeTranscript } from '../utils/audioNoiseCancellation';
import { useMicrophone } from '../hooks/useMicrophone';

interface InteractiveVoiceHRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (data: any) => void;
}

export const InteractiveVoiceHRModal: React.FC<InteractiveVoiceHRModalProps> = ({
  isOpen,
  onClose,
  onComplete
}) => {
  const [step, setStep] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputText, setInputText] = useState('');
  const [recognizedText, setRecognizedText] = useState('');

  // Custom prompt state for retries/errors
  const [customPrompt, setCustomPrompt] = useState<string | null>(null);
  const [changeMode, setChangeMode] = useState<'type' | 'from' | 'to' | 'ask_change' | null>(null);

  // Form Data
  const [language, setLanguage] = useState<'English' | 'Tamil' | ''>('');
  const [leaveType, setLeaveType] = useState('');
  
  // Stored internally as YYYY-MM-DD
  const [fromDateStr, setFromDateStr] = useState<string>('');
  const [toDateStr, setToDateStr] = useState<string>('');

  const {
    micState,
    micError,
    startListening,
    stopListening
  } = useMicrophone({
    language: language === 'Tamil' ? 'ta-IN' : 'en-IN',
    continuous: false,
    onResult: (transcript, confidence = 1) => {
      if (confidence < 0.4) {
         setCustomPrompt(language === 'Tamil' ? "மன்னிக்கவும், உங்கள் குரல் தெளிவாக கேட்கவில்லை. மீண்டும் சொல்லுங்கள்." : "Sorry, I could not hear you clearly. Please speak again.");
         return;
      }
      
      const cleanText = sanitizeTranscript(transcript);
      if (!cleanText) {
         setCustomPrompt(language === 'Tamil' ? "மன்னிக்கவும், உங்கள் குரல் தெளிவாக கேட்கவில்லை. மீண்டும் சொல்லுங்கள்." : "Sorry, I could not hear you clearly. Please speak again.");
         return;
      }
      
      setRecognizedText(cleanText);
      handleVoiceInput(cleanText);
    }
  });

  const isListening = micState === 'LISTENING' || micState === 'PROCESSING';

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setLanguage('');
      setLeaveType('');
      setFromDateStr('');
      setToDateStr('');
      setCustomPrompt(null);
      setChangeMode(null);
      setRecognizedText('');
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } else {
      stopListening();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    return () => {
      stopListening();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [isOpen, stopListening]);

  const speakText = (text: string, onEnd?: () => void) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'Tamil' ? 'ta-IN' : 'en-IN';
      
      utterance.onend = () => {
        setIsSpeaking(false);
        if (onEnd) onEnd();
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        if (onEnd) onEnd();
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      if (onEnd) onEnd();
    }
  };

  const getSystemAskText = () => {
    if (customPrompt) return customPrompt;
    
    if (language === 'Tamil') {
      switch (step) {
        case 2: return "என்ன வகையான விடுப்பு? Casual leave அல்லது Sick leave அல்லது Privilege leave?";
        case 3: return "From Date மற்றும் To Date சொல்லுங்கள்.";
        case 4: return "உங்கள் விடுப்பு கோரிக்கையை உறுதிப்படுத்துங்கள். ஆம் அல்லது இல்லை என்று சொல்லுங்கள்.";
        case 5: return "நன்றி! உங்கள் விடுப்பு கோரிக்கை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது.";
        default: return "";
      }
    } else {
      switch (step) {
        case 1: return "Welcome Tamil or English?";
        case 2: return "What type of leave? Casual leave or Sick leave or Privilege leave?";
        case 3: return "Please tell me the From Date and To Date.";
        case 4: return "Please confirm your leave request. Say Yes or No.";
        case 5: return "Thank you! Your leave request has been submitted successfully.";
        default: return "";
      }
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    
    const textToSpeak = getSystemAskText();
    if (textToSpeak) {
      stopListening();
      speakText(textToSpeak, () => {
        if (step < 5) {
          // Add a 600ms delay to prevent TTS and STT audio device collision on Windows
          setTimeout(() => {
            startListening();
          }, 600);
        }
      });
    }
  }, [step, customPrompt, language, isOpen]);



  // --- Date Parsing Utilities ---

  const toYYYYMMDD = (d: Date) => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatDisplayDate = (ymd: string) => {
    if (!ymd) return '';
    const [y, m, d] = ymd.split('-');
    const date = new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const calculateDays = (fromYMD: string, toYMD: string) => {
    if (!fromYMD || !toYMD) return 0;
    const from = new Date(fromYMD);
    const to = new Date(toYMD);
    const diff = to.getTime() - from.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
  };

  const parseSpokenDate = (str: string, referenceDate?: Date): Date | null => {
    if (!str) return null;
    let s = str.toLowerCase().replace(/(st|nd|rd|th)/g, '').trim();
    
    const today = new Date();
    today.setHours(0,0,0,0);

    if (s.includes('today') || s.includes('இன்று')) return new Date(today);
    if (s.includes('tomorrow') || s.includes('நாளை')) {
      const d = new Date(today); d.setDate(d.getDate()+1); return d;
    }
    
    let month = -1;
    let day = -1;

    // Check numeric 30/09, 30-09, 30.09
    const numMatch = s.match(/(\d{1,2})[\/\-\.](\d{1,2})/);
    if (numMatch) {
      day = parseInt(numMatch[1], 10);
      month = parseInt(numMatch[2], 10) - 1;
    } else {
      const months = [
        ['january', 'jan', 'ஜனவரி'], ['february', 'feb', 'பிப்ரவரி'],
        ['march', 'mar', 'மார்ச்'], ['april', 'apr', 'ஏப்ரல்'],
        ['may', 'மே'], ['june', 'jun', 'ஜூன்'],
        ['july', 'jul', 'ஜூலை'], ['august', 'aug', 'ஆகஸ்ட்'],
        ['september', 'sep', 'செப்டம்பர்'], ['october', 'oct', 'அக்டோபர்'],
        ['november', 'nov', 'நவம்பர்'], ['december', 'dec', 'டிசம்பர்']
      ];
      
      for (let i = 0; i < months.length; i++) {
        for (const name of months[i]) {
          if (s.includes(name)) { month = i; break; }
        }
        if (month !== -1) break;
      }
      
      const dayMatch = s.match(/\b(\d{1,2})\b/);
      const spokenMap: Record<string, number> = { 'first': 1, 'second': 2, 'third': 3, 'fourth': 4, 'fifth': 5, 'sixth':6, 'tenth':10, 'twentieth':20, 'thirtieth': 30, 'thirty': 30, 'thirty first': 31 };
      
      if (dayMatch) {
        day = parseInt(dayMatch[1], 10);
      } else {
        for (const [k, v] of Object.entries(spokenMap)) {
          if (s.includes(k)) { day = v; break; }
        }
      }
    }
    
    if (month !== -1 && day !== -1 && day >= 1 && day <= 31) {
      let year = today.getFullYear();
      let d = new Date(year, month, day);
      
      // Invalid calendar date check (e.g. Feb 30)
      if (d.getMonth() !== month) return null;
      
      // Auto assign year based on current / reference date
      if (referenceDate) {
         if (d.getTime() < referenceDate.getTime()) {
            year++;
            d = new Date(year, month, day);
         }
      } else {
        if (month < today.getMonth()) {
           year++;
           d = new Date(year, month, day);
        }
      }
      return d;
    }
    return null;
  };

  const handleVoiceInput = (text: string) => {
    const lowerText = text.toLowerCase();
    
    // STEP 1 - LANGUAGE
    if (step === 1) {
      if (lowerText.includes('english')) {
        setLanguage('English');
        setStep(2);
        setCustomPrompt(null);
      } else if (lowerText.includes('tamil') || lowerText.includes('தமிழ்')) {
        setLanguage('Tamil');
        setStep(2);
        setCustomPrompt(null);
      } else {
        setCustomPrompt(lowerText.match(/[a-z]/i) ? "Please say Tamil or English." : "தயவுசெய்து தமிழ் அல்லது ஆங்கிலம் என்று சொல்லுங்கள்.");
      }
    } 
    // STEP 2 - LEAVE TYPE
    else if (step === 2 && changeMode !== 'from' && changeMode !== 'to') {
      let matchedType = '';
      if (lowerText.includes('casual') || lowerText.includes('கேஷுவல்') || lowerText.includes('தற்செயல்')) matchedType = 'Casual Leave';
      else if (lowerText.includes('sick') || lowerText.includes('சிக்') || lowerText.includes('மருத்துவ')) matchedType = 'Sick Leave';
      else if (lowerText.includes('privilege') || lowerText.includes('பிரிவிலேஜ்')) matchedType = 'Privilege Leave';

      if (matchedType) {
        setLeaveType(matchedType);
        if (changeMode === 'type') {
          setChangeMode(null);
          setStep(4);
        } else {
          setStep(3);
        }
        setCustomPrompt(null);
      } else {
        setCustomPrompt(language === 'Tamil' ? "Casual leave அல்லது Sick leave அல்லது Privilege leave என்று சொல்லுங்கள்." : "Please say Casual leave, Sick leave, or Privilege leave.");
      }
    }
    // STEP 3 - DATES
    else if (step === 3 || changeMode === 'from' || changeMode === 'to') {
      let newFromD: Date | null = fromDateStr ? new Date(fromDateStr) : null;
      let newToD: Date | null = toDateStr ? new Date(toDateStr) : null;
      
      const today = new Date();
      today.setHours(0,0,0,0);

      // Correction modes
      if (changeMode === 'from') {
        newFromD = parseSpokenDate(text);
      } else if (changeMode === 'to') {
        newToD = parseSpokenDate(text, newFromD || undefined);
      } else {
        // Natural language parsing (English & Tamil mixed support)
        const fromMatch = text.match(/(?:from)\s+(.*?)\s+(?:to|till|until|through|up to)/i) || text.match(/(.*?)\s+(?:முதல்|இருந்து|ல இருந்து)\s+(.*?)\s+(?:வரை)/i);
        const toMatch = text.match(/(?:to|till|until|through|up to)\s+(.*)/i) || text.match(/(.*?)\s+(?:வரை)/i);
        
        let fromRaw = "";
        let toRaw = "";
        
        if (fromMatch) {
          if (fromMatch.length === 4) { // Tamil format: A முதல் B வரை
             fromRaw = fromMatch[1];
             toRaw = fromMatch[2];
          } else {
             fromRaw = fromMatch[1];
          }
        }
        if (!toRaw && toMatch) {
          toRaw = toMatch[1];
        }

        if (fromRaw && toRaw) {
          newFromD = parseSpokenDate(fromRaw);
          newToD = parseSpokenDate(toRaw, newFromD || undefined);
        } else if (fromRaw) {
          newFromD = parseSpokenDate(fromRaw);
        } else if (toRaw) {
          newToD = parseSpokenDate(toRaw, newFromD || undefined);
        } else {
          // Attempt to parse the whole text as a single date
          const parsed = parseSpokenDate(text);
          if (parsed) {
            if (!newFromD) {
               newFromD = parsed;
               if (lowerText.includes('today') || lowerText.includes('இன்று')) {
                  // Today implies single day if no To is specified
               }
            } else if (!newToD) {
               newToD = parsed;
            }
          }
        }
      }

      // Validations
      if (changeMode === 'from' && !newFromD) {
        setCustomPrompt(language === 'Tamil' ? "சரியான தேதியை சொல்லுங்கள்." : "Please provide a valid date.");
        return;
      }
      if (changeMode === 'to' && !newToD) {
        setCustomPrompt(language === 'Tamil' ? "சரியான தேதியை சொல்லுங்கள்." : "Please provide a valid date.");
        return;
      }

      if (newFromD && newFromD.getTime() < today.getTime()) {
        setCustomPrompt(language === 'Tamil' ? "தற்போதைய அல்லது எதிர்கால விடுப்பு தேதியை சொல்லுங்கள்." : "Please provide a current or future leave date.");
        return;
      }
      if (newFromD && newToD && newFromD.getTime() > newToD.getTime()) {
        setCustomPrompt(language === 'Tamil' ? "To Date, From Date-க்கு பிறகு அல்லது அதே தேதியாக இருக்க வேண்டும். தேதிகளை மீண்டும் சொல்லுங்கள்." : "The To Date must be on or after the From Date. Please provide the dates again.");
        return;
      }
      
      // Neither date detected
      if (!newFromD && !newToD) {
        setCustomPrompt(language === 'Tamil' ? "மன்னிக்கவும், தேதியை புரிந்துகொள்ள முடியவில்லை. From Date மற்றும் To Date-ஐ மீண்டும் சொல்லுங்கள்." : "Sorry, I could not understand the date. Please say the From Date and To Date again.");
        return;
      }

      if (newFromD) setFromDateStr(toYYYYMMDD(newFromD));
      if (newToD) setToDateStr(toYYYYMMDD(newToD));
      
      setChangeMode(null);

      if (!newFromD) {
        setCustomPrompt(language === 'Tamil' ? "From Date சொல்லுங்கள்." : "Please tell me the From Date.");
      } else if (!newToD) {
        setCustomPrompt(language === 'Tamil' ? "To Date சொல்லுங்கள்." : "Please tell me the To Date.");
      } else {
        setCustomPrompt(null);
        setStep(4);
      }
    }
    // STEP 4 - CONFIRM
    else if (step === 4) {
      if (changeMode === 'ask_change') {
        if (lowerText.includes('leave') || lowerText.includes('type') || lowerText.includes('விடுப்பு') || lowerText.includes('வகை')) {
          setChangeMode('type');
          setStep(2);
          setCustomPrompt(language === 'Tamil' ? "என்ன வகையான விடுப்பு? Casual leave அல்லது Sick leave அல்லது Privilege leave?" : "What type of leave? Casual leave or Sick leave or Privilege leave?");
        } else if (lowerText.includes('from') || lowerText.includes('முதல்')) {
          setChangeMode('from');
          setStep(3); 
          setCustomPrompt(language === 'Tamil' ? "புதிய From Date சொல்லுங்கள்." : "Please tell me the new From Date.");
        } else if (lowerText.includes('to') || lowerText.includes('வரை')) {
          setChangeMode('to');
          setStep(3);
          setCustomPrompt(language === 'Tamil' ? "புதிய To Date சொல்லுங்கள்." : "Please tell me the new To Date.");
        } else {
          setCustomPrompt(language === 'Tamil' ? "எதை மாற்ற வேண்டும்? Leave Type, From Date அல்லது To Date?" : "What would you like to change? Leave Type, From Date, or To Date?");
        }
        return;
      }
      
      if (lowerText.includes('yes') || lowerText.includes('ஆம்')) {
        setStep(5);
        setCustomPrompt(null);
        setTimeout(() => {
          let mappedType = leaveType;
          if (leaveType === 'Casual Leave') mappedType = 'Casual Leave (CL)';
          if (leaveType === 'Sick Leave') mappedType = 'Sick Leave (SL)';
          if (leaveType === 'Privilege Leave') mappedType = 'Earned Leave (EL)';
          
          onComplete({ 
            leaveType: mappedType, 
            dates: 'Custom',
            fromDate: fromDateStr,
            toDate: toDateStr,
            leaveDays: calculateDays(fromDateStr, toDateStr)
          });
          onClose();
        }, 3000);
      } else if (lowerText.includes('no') || lowerText.includes('இல்லை')) {
        setChangeMode('ask_change');
        setCustomPrompt(language === 'Tamil' ? "எதை மாற்ற வேண்டும்? Leave Type, From Date அல்லது To Date?" : "What would you like to change? Leave Type, From Date, or To Date?");
      } else {
        setCustomPrompt(language === 'Tamil' ? "உங்கள் விடுப்பு கோரிக்கையை உறுதிப்படுத்துங்கள். ஆம் அல்லது இல்லை என்று சொல்லுங்கள்." : "Please confirm your leave request. Say Yes or No.");
      }
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      setRecognizedText(inputText.trim());
      handleVoiceInput(inputText.trim());
      setInputText('');
    }
  };

  const renderContent = () => {
    if (step === 3 && (fromDateStr || toDateStr)) {
       return (
         <div className="bg-white p-4 rounded-xl border border-slate-200 mt-4 text-left shadow-sm max-w-sm mx-auto">
           <div className="font-medium text-slate-500">From Date: <span className="font-bold text-slate-900">{formatDisplayDate(fromDateStr) || '___'}</span></div>
           <div className="font-medium text-slate-500 mt-2">To Date: <span className="font-bold text-slate-900">{formatDisplayDate(toDateStr) || '___'}</span></div>
         </div>
       );
    }
    if (step === 4) {
      return (
         <div className="bg-white p-5 rounded-2xl border border-slate-200 mt-4 text-left w-full max-w-md mx-auto shadow-sm">
           <div className="text-center font-bold text-slate-400 tracking-widest text-xs mb-4 uppercase border-b border-slate-100 pb-2">Leave Dates Summary</div>
           <div className="font-medium text-slate-500 mb-2">Leave Type: <span className="font-bold text-slate-900">{leaveType}</span></div>
           <div className="font-medium text-slate-500 mb-2">From Date: <span className="font-bold text-slate-900">{formatDisplayDate(fromDateStr)}</span></div>
           <div className="font-medium text-slate-500 mb-4">To Date: <span className="font-bold text-slate-900">{formatDisplayDate(toDateStr)}</span></div>
           <div className="font-medium text-slate-500 pt-3 border-t border-slate-100">Leave Days: <span className="font-bold text-slate-900">{calculateDays(fromDateStr, toDateStr)} Days</span></div>
         </div>
      );
    }
    return null;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-slate-50 animate-in fade-in zoom-in duration-200">
      {/* Top Header */}
      <div className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">TVS Interactive Voice HR</h1>
            <p className="text-xs text-blue-100">System Asks, You Answer by Voice</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          {['Language', 'Leave Type', 'Dates', 'Confirm', 'Thank You'].map((label, idx) => {
            const num = idx + 1;
            const isActive = step === num;
            const isPast = step > num;
            return (
              <div key={label} className="flex items-center gap-2">
                <div className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${isActive ? 'bg-blue-600 text-white shadow-md' : isPast ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                  {num}. {label} {isPast && <Check className="inline w-3 h-3 ml-1" />}
                </div>
                {num < 5 && <div className="w-8 h-1 bg-slate-200 rounded-full mx-2 overflow-hidden">
                  <div className={`h-full bg-blue-500 transition-all ${isPast ? 'w-full' : 'w-0'}`} />
                </div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
        {/* Mic Visualizer */}
        <div className="relative mb-6 mt-4">
          {isListening && (
            <>
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-70"></div>
              <div className="absolute -inset-4 bg-blue-50 rounded-full animate-pulse opacity-50"></div>
            </>
          )}
          {isSpeaking && (
            <>
              <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-70"></div>
            </>
          )}
          <button 
            onClick={() => isListening ? stopListening() : startListening()}
            className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-colors ${
              micError ? 'bg-red-50 text-red-500 ring-4 ring-red-100' :
              isSpeaking ? 'bg-emerald-500 text-white' :
              isListening ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
            }`}
          >
            {micError ? <MicOff className="w-10 h-10" /> : 
             isSpeaking ? <Volume2 className="w-10 h-10 animate-bounce" /> :
             <Mic className={`w-10 h-10 ${isListening ? 'animate-pulse' : ''}`} />}
          </button>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-slate-500">
            {isSpeaking ? "System is speaking..." : "Tap Mic to Speak"}
          </div>
        </div>
        
        {micError && (
          <div className="mb-6 bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm font-medium">
            {micError}
          </div>
        )}

        <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
          {/* System Asks Box */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-sm font-bold text-slate-400 tracking-wider uppercase">System Asks:</span>
            </div>
            <h2 className="text-3xl font-bold text-blue-900 leading-tight">"{getSystemAskText()}"</h2>
            
            {renderContent()}
          </div>

          {/* User Recognized Command */}
          {recognizedText && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center animate-in fade-in max-w-md mx-auto">
              <span className="text-xs font-bold text-blue-500 uppercase tracking-wider block mb-1">You Said:</span>
              <p className="text-lg font-bold text-blue-900">"{recognizedText}"</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Input Area */}
      {step < 5 && (
        <div className="bg-white border-t border-slate-200 p-4">
          <form onSubmit={handleManualSubmit} className="max-w-4xl mx-auto flex gap-3 relative">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Or type your answer here..."
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 flex items-center justify-center transition-colors">
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
