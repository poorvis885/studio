'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Mic, MicOff, Video, VideoOff, ScreenShare, MessageSquare, Users, PhoneOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MeetingControlsProps {
  toggleSidebar: (view: 'participants' | 'chat') => void;
}

export function MeetingControls({ toggleSidebar }: MeetingControlsProps) {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLeave = () => {
    toast({ title: 'You have left the meeting.' });
    router.push('/dashboard');
  };

  const controls = [
    {
      label: isMicOn ? 'Mute' : 'Unmute',
      icon: isMicOn ? <Mic /> : <MicOff />,
      onClick: () => setIsMicOn(!isMicOn),
      variant: isMicOn ? 'secondary' : 'destructive',
    },
    {
      label: isCameraOn ? 'Stop Camera' : 'Start Camera',
      icon: isCameraOn ? <Video /> : <VideoOff />,
      onClick: () => setIsCameraOn(!isCameraOn),
      variant: isCameraOn ? 'secondary' : 'destructive',
    },
    {
      label: isScreenSharing ? 'Stop Sharing' : 'Share Screen',
      icon: <ScreenShare />,
      onClick: () => setIsScreenSharing(!isScreenSharing),
      variant: 'secondary',
    },
    {
      label: 'Participants',
      icon: <Users />,
      onClick: () => toggleSidebar('participants'),
      variant: 'secondary',
    },
    {
      label: 'Chat',
      icon: <MessageSquare />,
      onClick: () => toggleSidebar('chat'),
      variant: 'secondary',
    },
  ];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
      <div className="flex items-center justify-center gap-2 rounded-xl bg-card/80 backdrop-blur-sm p-2 shadow-2xl">
        <TooltipProvider>
          {controls.map((control, i) => (
            <Tooltip key={i}>
              <TooltipTrigger asChild>
                <Button
                  variant={control.variant as any}
                  size="icon"
                  className="rounded-lg h-12 w-12"
                  onClick={control.onClick}
                >
                  {control.icon}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{control.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
          <div className="h-8 w-px bg-border mx-2" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="destructive"
                size="icon"
                className="rounded-lg h-12 w-12"
                onClick={handleLeave}
              >
                <PhoneOff />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Leave Meeting</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
