import { Home, Search, Library } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 p-5 flex flex-col gap-6">
      <h1 className="text-xl font-bold">🎵 MyPlayer</h1>

      <nav className="flex flex-col gap-4 text-gray-300">
        <a href="#" className="flex items-center gap-3 hover:text-white">
          <Home size={20} /> Home
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-white">
          <Search size={20} /> Search
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-white">
          <Library size={20} /> Your Library
        </a>
      </nav>

      <div className="mt-6">
        <h2 className="text-sm font-semibold uppercase text-gray-400">
          Playlists
        </h2>
        <ul className="mt-2 flex flex-col gap-2 text-gray-300">
          <li className="hover:text-white">🔥 Workout Mix</li>
          <li className="hover:text-white">🌙 Chill Vibes</li>
          <li className="hover:text-white">🎧 Coding Beats</li>
        </ul>
      </div>
    </div>
  );
}
