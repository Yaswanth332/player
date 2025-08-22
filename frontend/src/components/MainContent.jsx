export default function MainContent() {
  return (
    <div className="flex-1 bg-gradient-to-b from-gray-800 to-gray-950 p-6 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6">Good Evening</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 cursor-pointer">
          <h3 className="font-semibold">Playlist 1</h3>
          <p className="text-sm text-gray-400">Artist 1, Artist 2</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 cursor-pointer">
          <h3 className="font-semibold">Playlist 2</h3>
          <p className="text-sm text-gray-400">Artist 3, Artist 4</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 cursor-pointer">
          <h3 className="font-semibold">Playlist 3</h3>
          <p className="text-sm text-gray-400">Artist 5, Artist 6</p>
        </div>
      </div>
    </div>
  );
}
