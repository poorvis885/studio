'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Mic, MicOff, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { cn } from '@/lib/utils';

interface ParticipantVideoProps {
  name: string;
  isMuted: boolean;
  avatarUrl: string;
  avatarHint: string;
  videoUrl: string;
  videoHint: string;
  isThumbnail?: boolean;
}

export function ParticipantVideo({
  name,
  isMuted,
  avatarUrl,
  avatarHint,
  videoUrl,
  videoHint,
  isThumbnail = false,
}: ParticipantVideoProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);

  return (
    <div className="relative h-full w-full bg-gray-800 rounded-lg flex items-center justify-center">
      {isVideoOn ? (
        <Image
          src={videoUrl}
          alt={`Video feed for ${name}`}
          fill
          className="object-cover"
          data-ai-hint={videoHint}
        />
      ) : (
        <Avatar className={cn(isThumbnail ? 'h-16 w-16' : 'h-32 w-32')}>
          <AvatarImage src={avatarUrl} alt={name} data-ai-hint={avatarHint} />
          <AvatarFallback>
            <User className="h-1/2 w-1/2" />
          </AvatarFallback>
        </Avatar>
      )}

      <div className="absolute bottom-2 left-2 bg-black/50 p-1 px-2 rounded-md text-xs flex items-center gap-2">
        {isMuted ? <MicOff className="h-4 w-4 text-red-500" /> : <Mic className="h-4 w-4" />}
        <span>{name}</span>
      </div>
      
      {/* A mock button to toggle video for demonstration */}
      <button onClick={() => setIsVideoOn(v => !v)} className='absolute top-2 right-2 p-2 bg-black/30 rounded-full text-xs'>
        {isVideoOn ? 'Vid Off' : 'Vid On'}
      </button>

    </div>
  );
}
