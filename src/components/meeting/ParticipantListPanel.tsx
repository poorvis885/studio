import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { MoreVertical, Mic, MicOff, VideoOff, XCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ParticipantListPanel() {
  const participants = [
    { id: 1, name: 'You', isHost: true, isMuted: true, imageId: 'participant-1' },
    { id: 2, name: 'Jane Doe', isHost: false, isMuted: false, imageId: 'participant-2' },
    { id: 3, name: 'John Smith', isHost: false, isMuted: false, imageId: 'participant-3' },
    { id: 4, name: 'Alex Ray', isHost: false, isMuted: true, imageId: 'participant-4' },
  ];

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {participants.map((p) => {
          const avatar = PlaceHolderImages.find(img => img.id === p.imageId);
          return (
            <div key={p.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {avatar && (
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={avatar.imageUrl} alt={p.name} data-ai-hint={avatar.imageHint} />
                    <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div>
                  <p className="font-semibold">{p.name}</p>
                  {p.isHost && <Badge variant="secondary">Host</Badge>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {p.isMuted ? (
                  <MicOff className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <Mic className="h-5 w-5 text-muted-foreground" />
                )}
                {p.id !== 1 && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <MicOff className="mr-2 h-4 w-4" />
                        <span>Mute</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <VideoOff className="mr-2 h-4 w-4" />
                        <span>Stop Video</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <XCircle className="mr-2 h-4 w-4" />
                        <span>Remove</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
