
import {
  FaMusic,
  FaHeart,
  FaClock,
  FaCog,
  FaSignOutAlt,
  FaSearch,
  FaBell,
  FaPlay,
  FaPlus,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex">

      {/* Sidebar */}
      <div className="w-64 bg-white/5 border-r border-white/10 backdrop-blur-md p-5 flex flex-col">

        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
            🎵
          </div>
          <h1 className="text-white font-bold text-xl">
            Musique
          </h1>
        </div>

        <div className="space-y-3">

          <div className="bg-purple-500/20 text-purple-300 p-3 rounded-xl cursor-pointer">
            Dashboard
          </div>

          <div className="text-gray-400 p-3 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-2">
            <FaMusic />
            My Playlists
          </div>

          <div className="text-gray-400 p-3 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-2">
            <FaHeart />
            Liked Songs
          </div>

          <div className="text-gray-400 p-3 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-2">
            <FaClock />
            Recent
          </div>

          <div className="text-gray-400 p-3 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-2">
            <FaCog />
            Settings
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="mt-auto text-red-400 flex items-center gap-2"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Topbar */}
        <div className="flex justify-between items-center mb-10">

          <div className="relative w-80">

            <FaSearch className="absolute top-4 left-4 text-gray-500" />

            <input
              type="text"
              placeholder="Search playlists..."
              className="w-full bg-white/10 text-white rounded-xl pl-12 pr-4 py-3 border border-white/10 outline-none"
            />

          </div>

          <div className="flex items-center gap-4">

            <button className="w-10 h-10 bg-white/10 rounded-xl text-white">
              <FaBell className="mx-auto" />
            </button>

            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0) || "U"}
            </div>

          </div>

        </div>

        {/* Greeting */}

        <div className="mb-8">
          <h2 className="text-white text-3xl font-bold">
            Good Evening, {user?.name || "User"} 👋
          </h2>

          <p className="text-gray-400">
            What are we listening to today?
          </p>
        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
            <p className="text-gray-400">Playlists</p>
            <h2 className="text-white text-4xl font-bold">12</h2>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
            <p className="text-gray-400">Songs</p>
            <h2 className="text-white text-4xl font-bold">348</h2>
          </div>

          <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
            <p className="text-gray-400">Hours</p>
            <h2 className="text-white text-4xl font-bold">84h</h2>
          </div>

        </div>

        {/* Now Playing */}

        <div className="bg-white/10 rounded-2xl p-5 mb-8 border border-white/10">

          <h3 className="text-white font-bold mb-3">
            Now Playing
          </h3>

          <div className="flex justify-between items-center">

            <div>
              <p className="text-white font-semibold">
                Blinding Lights
              </p>

              <p className="text-gray-400">
                The Weeknd
              </p>
            </div>

            <button className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white flex items-center justify-center">
              <FaPlay />
            </button>

          </div>

        </div>

        {/* Playlist Section */}

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-white text-2xl font-bold">
            My Playlists
          </h2>

          <button className="bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-3 rounded-xl text-white flex items-center gap-2">
            <FaPlus />
            Create Playlist
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-5">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white/10 rounded-2xl overflow-hidden border border-white/10"
            >
              <img
                src={`https://picsum.photos/400/200?random=${item}`}
                alt=""
                className="w-full h-40 object-cover"
              />

              <div className="p-4">

                <h3 className="text-white font-bold">
                  Workout Mix
                </h3>

                <p className="text-gray-400">
                  24 Songs
                </p>

                <button className="mt-4 bg-purple-500 px-4 py-2 rounded-lg text-white">
                  View Playlist
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;