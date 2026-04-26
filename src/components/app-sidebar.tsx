import React from "react";
import { Home, Trophy, Info, Settings, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarSeparator,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { SignOutButton } from "./SignOutButton";
const navItems = [
  { label: "Game Arena", path: "/", icon: Home },
  { label: "Leaderboard", path: "/leaderboard", icon: Trophy },
  { label: "About", path: "/about", icon: Info },
];
export function AppSidebar(): JSX.Element {
  const { pathname } = useLocation();
  return (
    <Sidebar className="border-r-white/5 bg-[#0f0c29]/95 text-white">
      <SidebarHeader className="border-b border-white/5 py-6">
        <div className="flex items-center gap-3 px-4">
          <div className="h-8 w-8 rounded-lg bg-neon-pink shadow-neon-pink flex items-center justify-center">
            <span className="font-black italic text-white">N</span>
          </div>
          <span className="text-lg font-black tracking-tighter uppercase italic">
            Neon <span className="text-neon-pink">Jackpot</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/40 uppercase text-[10px] font-black tracking-widest px-4 mb-2">Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === item.path}
                  className={pathname === item.path ? "bg-neon-pink/10 text-neon-pink" : "text-white/60 hover:text-white hover:bg-white/5"}
                >
                  <Link to={item.path} className="flex items-center gap-3 font-bold uppercase tracking-tight text-xs">
                    <item.icon className="h-4 w-4" /> 
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator className="bg-white/5 my-4" />
      </SidebarContent>
      <SidebarFooter className="border-t border-white/5 p-4 flex flex-col gap-4">
        <SignOutButton />
        <div className="text-[10px] text-white/30 text-center uppercase tracking-widest">v1.0.0 &bull; Beta</div>
      </SidebarFooter>
    </Sidebar>
  );
}