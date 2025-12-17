'use client';

import { useState } from 'react';
import { VideoGrid } from './VideoGrid';
import { MeetingControls } from './MeetingControls';
import { RightSidebar } from './RightSidebar';

export function MeetingRoom({ meetingId }: { meetingId: string }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarView, setSidebarView] = useState<'participants' | 'chat'>('participants');

  const toggleSidebar = (view: 'participants' | 'chat') => {
    if (isSidebarOpen && sidebarView === view) {
      setIsSidebarOpen(false);
    } else {
      setSidebarView(view);
      setIsSidebarOpen(true);
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-900 text-white">
      <div className="flex-1 flex flex-col relative">
        <div className="flex-1 p-4 overflow-hidden">
          <VideoGrid />
        </div>
        <MeetingControls toggleSidebar={toggleSidebar} />
      </div>
      <div
        className={`transition-all duration-300 ease-in-out bg-card text-card-foreground border-l ${
          isSidebarOpen ? 'w-full max-w-sm' : 'w-0'
        } overflow-hidden`}
      >
        <RightSidebar
          isOpen={isSidebarOpen}
          view={sidebarView}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>
    </div>
  );
}
