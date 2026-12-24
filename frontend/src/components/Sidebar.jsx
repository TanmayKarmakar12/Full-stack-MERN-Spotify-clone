import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Home, PlusSquare, LogOut, Music2 } from 'lucide-react';
import api from '../api/axios';
import { logoutUser } from '../store/authSlice';

export default function Sidebar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout'); // Adjust if your logout route uses GET
    } finally {
      dispatch(logoutUser());
      navigate('/login');
    }
  };

  return (
    <aside className="w-60 bg-black text-zinc-300 flex flex-col justify-between p-5 border-r border-zinc-900 shrink-0">
      <div>
        <div className="flex items-center gap-2 text-white font-bold text-xl mb-8">
          <Music2 className="text-green-500" size={28} />
          <span>Spotify Clone</span>
        </div>

        <nav className="space-y-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                isActive ? 'bg-zinc-800 text-white' : 'hover:text-white'
              }`
            }
          >
            <Home size={20} />
            Home
          </NavLink>

          {user?.role === 'artist' && (
            <NavLink
              to="/studio"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive ? 'bg-zinc-800 text-white' : 'hover:text-white'
                }`
              }
            >
              <PlusSquare size={20} />
              Artist Studio
            </NavLink>
          )}
        </nav>
      </div>

      {/* User / Auth Footer */}
      <div className="border-t border-zinc-800 pt-4">
        {user ? (
          <div className="flex items-center justify-between">
            <div className="truncate">
              <p className="text-sm font-semibold text-white truncate">{user.username}</p>
              <p className="text-xs text-zinc-500 truncate">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-zinc-400 hover:text-red-400 transition"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <NavLink
              to="/login"
              className="block w-full text-center py-2 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200"
            >
              Log In
            </NavLink>
            <NavLink
              to="/register"
              className="block w-full text-center py-2 rounded-full border border-zinc-700 text-white font-semibold text-sm hover:border-white"
            >
              Sign Up
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  );
}