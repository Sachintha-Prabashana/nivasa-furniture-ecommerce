import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut } from 'lucide-react';
import { PATHS } from '../../../routes/routePaths';
import { initialAdminUser } from '../../../data/mockUser';

const getInitials = (name?: string): string => {
  if (!name) return 'A';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
};

export const AdminProfileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const user = initialAdminUser;
  const initials = getInitials(user?.name);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    setIsOpen(false);
    navigate(PATHS.LOGIN);
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Profile Trigger Button (Circular Icon Only) */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-center rounded-full p-0.5 border border-[#E5E7EB] bg-white hover:border-[#C8A97E]/50 hover:bg-[#F3F4F6] transition-all cursor-pointer select-none shadow-sm"
        aria-label="Admin Profile Menu"
        title={user?.name || 'Admin Profile'}
      >
        {user?.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name || 'Admin'}
            className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-[#C8A97E] text-white font-serif font-bold text-xs flex items-center justify-center shrink-0 select-none shadow-sm">
            {initials}
          </div>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-60 bg-white border border-[#E5E7EB] rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="p-4 bg-[#F9FAFB] border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name || 'Admin'}
                  className="w-10 h-10 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#C8A97E] text-white font-serif font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {initials}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#111827] truncate">
                  {user?.name || 'Nivasa Admin'}
                </p>
                <p className="text-[11px] text-[#6B7280] truncate">{user?.email || 'admin@nivasa.lk'}</p>
                <span className="inline-block mt-0.5 text-[9px] font-bold text-[#C8A97E] uppercase tracking-wider">
                  {user?.role || 'Admin'}
                </span>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="p-2 space-y-1">
            <button
              onClick={() => {
                setIsOpen(false);
                navigate(PATHS.ADMIN_SETTINGS);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-xl transition-colors cursor-pointer text-left"
            >
              <User className="w-4 h-4 text-[#6B7280]" />
              <span>Admin Profile</span>
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                navigate(PATHS.ADMIN_SETTINGS);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-xl transition-colors cursor-pointer text-left"
            >
              <Settings className="w-4 h-4 text-[#6B7280]" />
              <span>Store Configuration</span>
            </button>

            <div className="my-1 border-t border-[#E5E7EB]" />

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-colors cursor-pointer text-left"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
