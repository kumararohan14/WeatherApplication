import React, { useState, useEffect } from 'react';

// Responsive Dashboard Layout (Tailwind CSS + React)
// Features:
// - Mobile hamburger that opens a sliding sidebar
// - Desktop permanent sidebar (collapsible on very small screens)
// - Search collapses to icon on mobile and expands on click
// - Accessible aria attributes + overlay to dismiss mobile sidebar
// - Smooth transitions and minimal markup to drop into your app

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close mobile menu on ESC
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans antialiased">
      {/* Mobile overlay (visible when mobile menu open) */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 bg-black/30 z-30 transition-opacity duration-200 md:hidden ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Sidebar - desktop & mobile drawer */}
      <aside
        className={`bg-white shadow-lg border-r border-gray-200 z-40 transform transition-transform duration-200
          md:static md:translate-x-0
          ${mobileOpen ? 'fixed left-0 top-0 bottom-0 w-64 translate-x-0' : 'fixed left-0 top-0 bottom-0 w-64 -translate-x-full md:translate-x-0 md:w-20'}`}
        aria-label="Sidebar"
      >
        <div className="h-full flex flex-col items-center py-6 md:items-start md:px-4">
          {/* Logo + optional close button on mobile */}
          <div className="w-full flex items-center justify-between px-4 md:justify-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">W</div>
              <span className="hidden md:inline font-semibold text-gray-800">Weather</span>
            </div>

            {/* Close button only on mobile drawer */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
            >
              ✕
            </button>
          </div>

          {/* Nav */}
          <nav className="mt-8 flex flex-col gap-4 w-full items-center md:items-start">
            <SidebarIcon icon="🏠" label="Home" active />
            <SidebarIcon icon="☁️" label="Weather" />
            <SidebarIcon icon="📍" label="Locations" />
            <SidebarIcon icon="📅" label="Calendar" />
            <SidebarIcon icon="⚙️" label="Settings" />
          </nav>

          {/* Optional bottom area for small screens */}
          <div className="mt-auto mb-4 w-full px-4 hidden md:block">
            <button className="w-full text-left rounded-lg py-2 px-3 hover:bg-gray-100">Profile & Settings</button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between bg-white p-3 md:p-4 shadow-md border-b border-gray-200 z-10">
          <div className="flex items-center gap-3">
            {/* Hamburger visible on mobile */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
            >
              ☰
            </button>

            {/* Profile on small screens collapsed to avatar only */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
                <img src="https://i.pravatar.cc/40" alt="User" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm text-gray-500">Hello,</p>
                <p className="font-semibold text-gray-800">Sajibur Rahman</p>
              </div>
            </div>
          </div>

          {/* Search + Icons */}
          <div className="flex items-center gap-4">
            {/* Search - hidden on very small screens, replaced by icon */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search Here..."
                className="pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-200 w-64 md:w-80"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>

            {/* Search icon for xs screens */}
            <button
              className="sm:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setSearchOpen(prev => !prev)}
              aria-label="Open search"
            >
              🔍
            </button>

            {/* Icons */}
            <button className="text-gray-500 text-xl p-2 rounded-md hover:bg-gray-100">📅</button>
            <button className="text-gray-500 text-xl p-2 rounded-md hover:bg-gray-100">🔔</button>
            <button className="text-gray-500 text-xl p-2 rounded-md hover:bg-gray-100">⚙️</button>
          </div>
        </header>

        {/* Mobile search panel (overlay) */}
        <div className={`sm:hidden transition-all duration-200 ${searchOpen ? 'h-16 py-2' : 'h-0 overflow-hidden'}`}>
          <div className="px-4">
            <div className="relative">
              <input
                type="text"
                autoFocus={searchOpen}
                placeholder="Search Here..."
                className="pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-200 w-full"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

// Sidebar icon component keeps markup small and consistent
function SidebarIcon({ icon, label, active }) {
  return (
    <button
      title={label}
      className={`flex items-center gap-3 w-full md:w-auto md:px-3 md:py-2 rounded-xl transition-all duration-200 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-200 justify-center md:justify-start ${
        active ? 'bg-blue-100 text-blue-600 shadow-md' : 'text-gray-500'
      }`}
      aria-current={active ? 'true' : 'false'}
    >
      <span className="text-2xl">{icon}</span>
      <span className="hidden md:inline text-sm font-medium">{label}</span>
    </button>
  );
}
