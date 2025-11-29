import { useEffect } from 'react';

// Very small stubbed hook that later will manage Agora/Twilio
export default function useVoiceConnection(podId?: string) {
  useEffect(() => {
    if (!podId) return;
    // placeholder: connect to voice SDK
    return () => {
      // disconnect
    };
  }, [podId]);

  return {
    connected: false,
    join: () => {},
    leave: () => {},
  };
}
