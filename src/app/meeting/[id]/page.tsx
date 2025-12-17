import { MeetingRoom } from "@/components/meeting/MeetingRoom";

export default function MeetingPage({ params }: { params: { id: string } }) {
  return (
    <MeetingRoom meetingId={params.id} />
  );
}
