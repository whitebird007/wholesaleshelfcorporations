import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Package, 
  Settings, 
  User,
  LogOut,
  Menu,
  Bell,
  ArrowLeft,
  Zap,
  Users,
  Calendar,
  ClipboardList,
  UserCheck,
  Send,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_TITLE } from "@/const";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";
import { useNotifications } from "@/hooks/useNotifications";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { data: user } = trpc.auth.me.useQuery();
  const { notifications, unreadCount, markAllAsRead, clearNotifications } = useNotifications();
  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      toast.success("Logged out successfully");
      setLocation("/");
    },
  });

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Reservations", href: "/admin/reservations", icon: FileText },
    { name: "Analysis Requests", href: "/admin/analysis-requests", icon: MessageSquare },
    { name: "Inventory", href: "/admin/inventory", icon: Package },
    { name: "Messages", href: "/admin/messages", icon: MessageSquare },
    { name: "Settings", href: "/admin/settings", icon: Settings },
    { name: "Profile", href: "/admin/profile", icon: User },
  ];

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="h-full w-64 bg-white border-r-2 border-gray-200 shadow-xl flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b-2 border-gray-200">
            <Link href="/admin">
              <a className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                  <LayoutDashboard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-lg bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {APP_TITLE}
                  </h1>
                  <p className="text-xs text-gray-500">Admin Panel</p>
                </div>
              </a>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location === item.href || (item.href !== "/admin" && location.startsWith(item.href));
              const Icon = item.icon;
              
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-primary/10 to-purple-600/10 text-primary border-2 border-primary/20 shadow-md"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-2 border-transparent"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </a>
                </Link>
              );
            })}
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t-2 border-gray-200 space-y-3">
            <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
                {user?.name?.charAt(0) || "A"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{user?.name || "Admin"}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full justify-start gap-3 border-2 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Top Header Bar - positioned relative to sidebar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white border-b-2 border-gray-200 shadow-sm lg:ml-64">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="lg:hidden">
            <Button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              size="icon"
              variant="outline"
              className="border-2"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.history.back()}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          
          <div className="flex-1" />
          
          {/* Dashboard Navigation Buttons */}
          <div className="hidden lg:flex gap-2 items-center">
            <Link href="/admin/team">
              <Button variant="outline" size="sm" className="gap-1 border-2">
                <Users className="w-4 h-4" />
                Team
              </Button>
            </Link>
            <Link href="/admin/availability">
              <Button variant="outline" size="sm" className="gap-1 border-2">
                <Calendar className="w-4 h-4" />
                Availability
              </Button>
            </Link>
            <Link href="/admin/appointments">
              <Button variant="outline" size="sm" className="gap-1 border-2">
                <ClipboardList className="w-4 h-4" />
                Appointments
              </Button>
            </Link>
            <Link href="/admin/follow-ups">
              <Button variant="outline" size="sm" className="gap-1 border-2">
                <UserCheck className="w-4 h-4" />
                Follow-ups
              </Button>
            </Link>
            <Link href="/admin/campaigns">
              <Button variant="outline" size="sm" className="gap-1 border-2">
                <Send className="w-4 h-4" />
                Campaigns
              </Button>
            </Link>
            <Link href="/admin/reports">
              <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white gap-1">
                <BarChart3 className="w-4 h-4" />
                Reports
              </Button>
            </Link>
          </div>
          
          {/* Mobile Quick Actions Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 border-2 lg:hidden">
                <Zap className="w-4 h-4" />
                <span>Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Navigation</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/admin/team" className="flex items-center gap-2 cursor-pointer">
                  <Users className="w-4 h-4" />
                  Team
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/admin/availability" className="flex items-center gap-2 cursor-pointer">
                  <Calendar className="w-4 h-4" />
                  Availability
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/admin/appointments" className="flex items-center gap-2 cursor-pointer">
                  <ClipboardList className="w-4 h-4" />
                  Appointments
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/admin/follow-ups" className="flex items-center gap-2 cursor-pointer">
                  <UserCheck className="w-4 h-4" />
                  Follow-ups
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/admin/campaigns" className="flex items-center gap-2 cursor-pointer">
                  <Send className="w-4 h-4" />
                  SMS Campaigns
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/admin/reports" className="flex items-center gap-2 cursor-pointer font-semibold">
                  <BarChart3 className="w-4 h-4" />
                  View Reports
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          {/* Notification Bell */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="relative border-2">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs"
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between">
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={markAllAsRead}
                    className="h-6 text-xs"
                  >
                    Mark all read
                  </Button>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-sm text-gray-500">
                    No notifications yet
                  </div>
                ) : (
                  notifications.map((notification, index) => (
                    <DropdownMenuItem key={index} className="flex flex-col items-start p-3 cursor-pointer">
                      <div className="flex items-center gap-2 w-full">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{notification.title}</p>
                          <p className="text-xs text-gray-600">{notification.message}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {notification.type === 'reservation' ? '💰' : notification.type === 'analysis_request' ? '📋' : '💬'}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(notification.timestamp).toLocaleTimeString()}
                      </p>
                    </DropdownMenuItem>
                  ))
                )}
              </div>
              
              {notifications.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={clearNotifications}
                    className="text-center justify-center text-sm text-red-600 cursor-pointer"
                  >
                    Clear all notifications
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen pt-16 lg:pt-16">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
