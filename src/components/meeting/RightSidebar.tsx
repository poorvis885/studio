import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ParticipantListPanel } from './ParticipantListPanel';
import { ChatPanel } from './ChatPanel';
import { Button } from '../ui/button';
import { X } from 'lucide-react';

interface RightSidebarProps {
  isOpen: boolean;
  view: 'participants' | 'chat';
  onClose: () => void;
}

export function RightSidebar({ isOpen, view, onClose }: RightSidebarProps) {
  if (!isOpen) return null;

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="font-semibold text-lg capitalize">{view}</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      <Tabs defaultValue={view} value={view} className="flex-1 flex flex-col">
        {/* TabsList is visually hidden but needed for tab context */}
        <TabsList className="hidden">
          <TabsTrigger value="participants">Participants</TabsTrigger>
          <TabsTrigger value="chat">Chat</TabsTrigger>
        </TabsList>
        <TabsContent value="participants" className="flex-1 overflow-y-auto mt-0">
          <ParticipantListPanel />
        </TabsContent>
        <TabsContent value="chat" className="mt-0 flex-1 flex flex-col">
          <ChatPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
