import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { 
  LayoutDashboard, 
  GraduationCap, 
  CalendarDays, 
  Bell, 
  User, 
  Users, 
  FileEdit,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const [location] = useLocation();
  const { currentRole, logout, currentUser } = useAuth();

  const studentLinks = [
    { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/student/performance", label: "Performance", icon: GraduationCap },
    { href: "/student/meetings", label: "Meetings", icon: CalendarDays },
    { href: "/student/alerts", label: "Alerts", icon: Bell },
    { href: "/student/profile", label: "Profile", icon: User },
  ];

  const mentorLinks = [
    { href: "/mentor/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/mentor/students", label: "My Students", icon: Users },
    { href: "/mentor/add-performance", label: "Add Marks", icon: FileEdit },
    { href: "/mentor/meetings", label: "Meetings", icon: CalendarDays },
    { href: "/mentor/alerts", label: "Alerts", icon: Bell },
  ];

  const links = currentRole === "student" ? studentLinks : currentRole === "mentor" ? mentorLinks : [];

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col h-full border-r border-sidebar-border shadow-xl z-10 flex-shrink-0 transition-all duration-300 hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span>EduPortal</span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-4 px-3">
          {currentRole === "student" ? "Student Menu" : "Mentor Menu"}
        </div>
        {links.map((link) => {
          const isActive = location === link.href || location.startsWith(`${link.href}/`);
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="block w-full">
              <div
                data-testid={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors cursor-pointer group relative overflow-hidden",
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md" />
                )}
                <Icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground/80")} />
                <span>{link.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border bg-sidebar-accent/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            {currentUser?.name?.charAt(0) || "U"}
          </div>
          <div className="flex flex-col min-w-0 overflow-hidden">
            <span className="text-sm font-medium truncate">{currentUser?.name || "User"}</span>
            <span className="text-xs text-sidebar-foreground/60 truncate">{currentUser?.email || "user@edu.com"}</span>
          </div>
        </div>
        <button
          data-testid="button-logout-sidebar"
          onClick={logout}
          className="flex items-center justify-center gap-2 w-full py-2 text-sm font-medium text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}