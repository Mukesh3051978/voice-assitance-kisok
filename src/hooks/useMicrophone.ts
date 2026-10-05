import { useState, useRef, useCallback, useEffect } from 'react';
import { wakeUpMicrophone } from '../utils/audioNoiseCancellation';

export type MicState = 'IDLE' | 'REQUESTING_PERMISSION' | 'LISTENING' | 'PROCESSING' | 'ERROR' | 'STOPPED';

interface UseMicrophoneOptions {
  onResult?: (transcript: string, confidence?: number) => void;
  onEnd?: () => void;
  language?: string;
  continuous?: boolean;
}

export const useMicrophone = ({ onResult, onEnd, language = 'en-US', continuous = false }: UseMicrophoneOptions) => {
  const [micState, setMicState] = useState<MicState>('IDLE');
  const [micError, setMicError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isNoiseCancellationActive, setIsNoiseCancellationActive] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);
  const isComponentMounted = useRef(true);

  useEffect(() => {
    isComponentMounted.current = true;
    
    // Check permission status if API available
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'microphone' as PermissionName }).then((result) => {
        if (!isComponentMounted.current) return;
        setHasPermission(result.state === 'granted');
        result.onchange = () => {
          if (!isComponentMounted.current) return;
          setHasPermission(result.state === 'granted');
        };
      }).catch((err) => {
        console.warn('Permissions query failed:', err);
      });
    }

    return () => {
      isComponentMounted.current = false;
      stopListening();
    };
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort(); // Force immediate stop
      } catch (e) {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (isComponentMounted.current) {
      setMicState('STOPPED');
    }
  }, []);

  const startListening = useCallback(async () => {
    if (micState === 'REQUESTING_PERMISSION' || micState === 'LISTENING') return;

    setMicError(null);
    setMicState('REQUESTING_PERMISSION');

    // 1. Verify HTTPS / Localhost securely
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      setMicError('Speech recognition requires a secure connection (HTTPS or localhost).');
      setMicState('ERROR');
      return;
    }

    // 2. Clear any lingering OS lock & inspect capabilities
    const ancSupported = await wakeUpMicrophone();
    setIsNoiseCancellationActive(ancSupported);

    // 3. Setup Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicError('Your browser does not support Speech Recognition.');
      setMicState('ERROR');
      return;
    }

    if (recognitionRef.current) {
      stopListening();
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language;
      recognition.continuous = continuous;
      recognition.interimResults = false;

      recognition.onstart = () => {
        if (!isComponentMounted.current) {
          recognition.abort();
          return;
        }
        setMicState('LISTENING');
        console.log('[useMicrophone] Recognition started');
      };

      recognition.onresult = (event: any) => {
        if (!isComponentMounted.current) return;
        const current = event.resultIndex;
        const transcript = event.results[current][0].transcript;
        const confidence = event.results[current][0].confidence;
        console.log('[useMicrophone] Result received:', transcript);
        setMicState('PROCESSING');
        if (onResult) {
          onResult(transcript, confidence);
        }
      };

      recognition.onerror = (event: any) => {
        if (!isComponentMounted.current) return;
        console.warn('[useMicrophone] Error:', event.error);
        
        setMicState('ERROR');
        stopListening();

        switch (event.error) {
          case 'not-allowed':
            setMicError('Microphone permission denied. Please allow mic access in your browser.');
            break;
          case 'audio-capture':
            setMicError('Mic in use by another tab/app (e.g. Zoom, Modal). Please close it or click to retry.');
            break;
          case 'network':
            setMicError('Network error occurred during speech recognition.');
            break;
          case 'aborted':
            // user aborted or system aborted, safe retry
            setMicError('Microphone was aborted. Click to retry.');
            break;
          case 'no-speech':
            // not a hard error, just no speech detected
            setMicError(null);
            setMicState('IDLE');
            break;
          default:
            setMicError('Microphone error: ' + event.error);
        }
      };

      recognition.onend = () => {
        if (!isComponentMounted.current) return;
        console.log('[useMicrophone] Recognition ended');
        if (micState !== 'ERROR' && micState !== 'PROCESSING') {
          setMicState('IDLE');
        }
        if (onEnd) {
          onEnd();
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('[useMicrophone] Failed to start:', err);
      if (isComponentMounted.current) {
        setMicError('Failed to initialize microphone. Please retry.');
        setMicState('ERROR');
      }
    }
  }, [micState, language, continuous, onResult, onEnd, stopListening]);

  return {
    micState,
    micError,
    hasPermission,
    isNoiseCancellationActive,
    startListening,
    stopListening,
    setMicState // exposed for manual UI transitions like processing -> idle
  };
};
