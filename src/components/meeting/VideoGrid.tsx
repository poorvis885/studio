import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ParticipantVideo } from "./ParticipantVideo";

export function VideoGrid() {
  const participants = [
    { id: 1, name: 'You', isMuted: true, imageId: 'participant-1', videoPlaceholderId: 'video-placeholder-1' },
    { id: 2, name: 'Jane Doe', isMuted: false, imageId: 'participant-2', videoPlaceholderId: 'video-placeholder-2' },
    { id: 3, name: 'John Smith', isMuted: false, imageId: 'participant-3', videoPlaceholderId: 'video-placeholder-3' },
    { id: 4, name: 'Alex Ray', isMuted: true, imageId: 'participant-4', videoPlaceholderId: 'video-placeholder-4' },
  ];

  const mainParticipant = participants[1];
  const otherParticipants = participants.filter(p => p.id !== mainParticipant.id);

  const mainParticipantImage = PlaceHolderImages.find(p => p.id === mainParticipant.imageId);
  const mainParticipantVideo = PlaceHolderImages.find(p => p.id === mainParticipant.videoPlaceholderId);

  return (
    <div className="h-full w-full flex flex-col gap-4">
      <div className="flex-1 rounded-lg overflow-hidden">
        {mainParticipantImage && mainParticipantVideo &&
          <ParticipantVideo
            name={mainParticipant.name}
            isMuted={mainParticipant.isMuted}
            avatarUrl={mainParticipantImage.imageUrl}
            avatarHint={mainParticipantImage.imageHint}
            videoUrl={mainParticipantVideo.imageUrl}
            videoHint={mainParticipantVideo.imageHint}
          />
        }
      </div>
      <div className="flex justify-center gap-4">
        {otherParticipants.map(p => {
          const avatar = PlaceHolderImages.find(img => img.id === p.imageId);
          const video = PlaceHolderImages.find(img => img.id === p.videoPlaceholderId);
          return (
            <div key={p.id} className="w-1/4 max-w-[250px] aspect-video rounded-lg overflow-hidden">
              {avatar && video &&
                <ParticipantVideo
                  name={p.name}
                  isMuted={p.isMuted}
                  avatarUrl={avatar.imageUrl}
                  avatarHint={avatar.imageHint}
                  videoUrl={video.imageUrl}
                  videoHint={video.imageHint}
                  isThumbnail
                />
              }
            </div>
          )
        })}
      </div>
    </div>
  );
}
