'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Video, Plus, LogIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function DashboardClient() {
  const [meetingId, setMeetingId] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const startNewMeeting = () => {
    const newMeetingId = `connectnow-${Math.random().toString(36).substring(2, 9)}`;
    toast({
      title: 'Creating Meeting',
      description: `Joining meeting: ${newMeetingId}`,
    });
    router.push(`/meeting/${newMeetingId}`);
  };

  const joinMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (meetingId.trim()) {
      toast({
        title: 'Joining Meeting',
        description: `Joining meeting: ${meetingId}`,
      });
      router.push(`/meeting/${meetingId.trim()}`);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a valid meeting ID.',
      });
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            New Meeting
          </CardTitle>
          <CardDescription>Start a new meeting and invite others.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={startNewMeeting} className="w-full">
            <Video className="mr-2 h-4 w-4" /> Start Instant Meeting
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LogIn className="h-5 w-5" />
            Join a Meeting
          </CardTitle>
          <CardDescription>Enter a meeting ID to join an existing meeting.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={joinMeeting} className="flex gap-2">
            <Input
              value={meetingId}
              onChange={(e) => setMeetingId(e.target.value)}
              placeholder="Enter meeting ID"
            />
            <Button type="submit">Join</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
