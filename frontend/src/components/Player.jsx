import { Play, SkipBack, SkipForward, Volume2 } from "lucide-react";

export default function PlayerBar() {
  return (
    <div className="h-20 bg-gray-900 border-t border-gray-800 flex items-center justify-between px-6">
      {/* Song Info */}
      <div className="flex items-center gap-4">
        <img
          src="https://via.placeholder.com/50"
          alt="Song Cover"
          className="w-12 h-12 rounded"
        />
        <div>
          <h4 className="font-semibold">Song Title</h4>
          <p className="text-sm text-gray-400">Artist Name</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <SkipBack className="cursor-pointer" />
        <Play className="cursor-pointer" />
        <SkipForward className="cursor-pointer" />
      </div>

      {/* Volume */}
      <div className="flex items-center gap-2">
        <Volume2 />
        <input type="range" className="w-24" />
      </div>
    </div>
  );
}
