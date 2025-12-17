import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ChatPanel() {
  const messages = [
    {
      id: 1,
      name: 'Jane Doe',
      avatarId: 'participant-2',
      text: 'Hey everyone, glad you could make it!',
      time: '10:30 AM',
    },
    {
      id: 2,
      name: 'You',
      avatarId: 'participant-1',
      text: 'Hi Jane! Looking forward to this.',
      isYou: true,
    },
    {
      id: 3,
      name: 'Alex Ray',
      avatarId: 'participant-4',
      text: 'Morning all.',
      time: '10:31 AM',
    },
    {
      id: 4,
      name: 'Jane Doe',
      avatarId: 'participant-2',
      text: "Let's get started. I'm sharing my screen now.",
      time: '10:32 AM',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg) => {
            const avatar = PlaceHolderImages.find(p => p.id === msg.avatarId);
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${msg.isYou ? 'flex-row-reverse' : ''}`}
              >
                {avatar && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={avatar.imageUrl} alt={msg.name} data-ai-hint={avatar.imageHint} />
                    <AvatarFallback>{msg.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`rounded-lg p-3 max-w-[75%] ${
                    msg.isYou ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form className="flex gap-2">
          <Input placeholder="Type a message..." />
          <Button type="submit">Send</Button>
        </form>
      </div>
    </div>
  );
}
