import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import { motion, AnimatePresence } from "framer-motion";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter
} from "@/components/ui/sidebar";
import { FileText, LayoutDashboard, Settings, LogOut, Sword } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { logout, user } = useAuth();
  const [brutalMode, setBrutalMode] = useState(false);

  // Apply brutal mode class to body
  if (typeof document !== 'undefined') {
    if (brutalMode) document.body.classList.add('brutal-mode');
    else document.body.classList.remove('brutal-mode');
  }

  const navItems = [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Projects", url: "/dashboard", icon: FileText },
    { title: "Settings", url: "/settings", icon: Settings },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background selection:bg-primary/30">
        <Sidebar className="border-r border-white/5 bg-background/50 backdrop-blur-lg">
          <SidebarHeader className="p-6">
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)] group-hover:shadow-[0_0_25px_rgba(220,38,38,0.8)] transition-all duration-500">
                <Sword className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-display font-bold tracking-widest text-white">RUTHLESS</h1>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="gap-2 px-2">
                  {navItems.map((item) => {
                    const isActive = location === item.url;
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={isActive} className="rounded-md transition-all duration-300">
                          <Link href={item.url} className={`flex items-center gap-3 px-4 py-3 ${isActive ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'text-muted-foreground hover:text-white hover:bg-white/5'}`}>
                            <item.icon className="w-4 h-4" />
                            <span className="font-medium tracking-wide text-sm">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-white/5 gap-4">
            <div className="flex items-center justify-between px-2 py-2 rounded-md bg-white/5 border border-white/5">
              <div className="flex items-center gap-2">
                <Sword className={`w-4 h-4 ${brutalMode ? 'text-primary' : 'text-muted-foreground'}`} />
                <Label htmlFor="brutal-mode" className="text-xs font-semibold tracking-wider text-muted-foreground cursor-pointer">BRUTAL MODE</Label>
              </div>
              <Switch id="brutal-mode" checked={brutalMode} onCheckedChange={setBrutalMode} />
            </div>
            
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary border border-white/10 flex items-center justify-center overflow-hidden">
                  {user?.profileImageUrl ? (
                    <img src={user.profileImageUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs font-display">{user?.email?.charAt(0).toUpperCase() || 'U'}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white truncate max-w-[100px]">{user?.firstName || 'Writer'}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Premium</span>
                </div>
              </div>
              <button onClick={() => logout()} className="text-muted-foreground hover:text-white p-2 rounded-md hover:bg-white/5 transition-colors">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </SidebarFooter>
        </Sidebar>
        
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="flex-1 overflow-y-auto px-6 py-8 md:px-10 md:py-12 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={location}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="max-w-6xl mx-auto h-full"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
