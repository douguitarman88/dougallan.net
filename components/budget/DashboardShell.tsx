"use client";

import React, { useState } from "react";
import SidebarNavLink from "./SidebarNavLink";
import { signOut } from '@/app/(login)/login/actions';
import { ToastProvider } from "@/components/providers/toast-provider";

interface DashboardShellProps {
  children: React.ReactNode;
  user: any;
  firstName: string;
  lastName: string;
  firstInitial: string;
  lastInitial: string;
}

const navItems = [
  {
    label: "Finance",
    icon: "📊",
    subItems: [
      { label: "Budget", href: "/budget" },
      { label: "Add Recurring Expense", href: "/budget/add-recurring-expense" },
      { label: "Add New Budget", href: "/budget/add-budget" },
      { label: "Analytics", href: "#" },
      { label: "Marketing", href: "#" },
    ],
  },
  { label: "Calendar", icon: "📅" },
  { label: "Profile", icon: "👤" },
  { label: "Settings", icon: "⚙️" },
];

export default function DashboardShell({
  children,
  user,
  firstName,
  lastName,
  firstInitial,
  lastInitial,
}: DashboardShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f1f5f9] text-[#64748b] font-sans antialiased">
      {/* --- MOBILE OVERLAY --- */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#1c2434] text-[#dee4ee] transition-all duration-300 ease-in-out lg:static
          ${isSidebarOpen ? "w-72" : "w-72 lg:w-20"} 
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3c50e0] font-bold text-white text-lg">
              T
            </div>
            {(isSidebarOpen || isMobileOpen) && (
              <span className="text-2xl font-semibold text-white tracking-wide">
                TailAdmin
              </span>
            )}
          </div>
          {/* Mobile Close Button */}
          <button
            className="lg:hidden text-slate-400 hover:text-white text-xl"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#8a99ad] px-2">
            {isSidebarOpen || isMobileOpen ? "MENU" : "•••"}
          </div>
          <ul className="space-y-1.5">
            {navItems.map((item, index) => (
              <SidebarNavLink
                key={index}
                label={item.label}
                icon={item.icon}
                isSidebarOpen={isSidebarOpen}
                isMobileOpen={isMobileOpen}
                subItems={item.subItems}
                onLinkClick={() => setIsMobileOpen(false)}
              />
            ))}
          </ul>
        </nav>
      </aside>

      {/* --- MAIN CONTENT WRAPPER --- */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-20 w-full items-center justify-between border-b border-[#e2e8f0] bg-white px-4 shadow-sm md:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="rounded-sm border border-[#e2e8f0] bg-white p-2 shadow-sm hover:bg-slate-50 lg:hidden text-black"
              aria-label="Open mobile menu"
            >
              ☰
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="hidden rounded-sm border border-[#e2e8f0] bg-white p-2 shadow-sm hover:bg-slate-50 lg:block text-black"
              aria-label="Toggle desktop sidebar"
            >
              ☰
            </button>
          </div>

          {/* User Controls */}
          <div className="flex items-center gap-3">
            {/* Visible on mobile & desktop, adjusted spacing */}
            <div className="text-right">
              <span className="block text-xs sm:text-sm font-medium text-black">
                <strong>
                  {firstName}&nbsp;{lastName}
                </strong>
              </span>
              {user && (
                <form action={signOut}>
                  <button
                    type="submit"
                    className="block w-full text-right text-xs sm:text-sm font-bold text-slate-600 hover:text-red-600 cursor-pointer"
                  >
                    Log Out
                  </button>
                </form>
              )}
            </div>
            <div className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full bg-slate-300 overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-[#3c50e0] text-white font-bold">
                {firstInitial}
                {lastInitial}
              </div>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10">
          <div className="mx-auto">
            <ToastProvider>{children}</ToastProvider>
          </div>
        </main>
      </div>
    </div>
  );
}
