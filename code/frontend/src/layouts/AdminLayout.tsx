import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from '../components/common/admin/AdminSidebar';
import { AdminHeader } from '../components/common/admin/AdminHeader';

export interface AdminOutletContext {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function AdminLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  // Reset search query & close mobile drawer during render when route changes
  const [prevPathname, setPrevPathname] = useState(location.pathname);
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    setSearchQuery('');
    if (isMobileSidebarOpen) {
      setIsMobileSidebarOpen(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] text-[#111827] font-sans antialiased selection:bg-[#C8A97E]/30 selection:text-[#C8A97E]">
      {/* Sidebar (Desktop & Mobile Drawer) */}
      <AdminSidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
      />

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <AdminHeader
          onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet context={{ searchQuery, setSearchQuery } satisfies AdminOutletContext} />
        </main>
      </div>
    </div>
  );
}
