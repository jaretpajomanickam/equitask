import { useState } from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { useEquitask } from '../../context/EquitaskContext';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { AppNotification } from '../../types';

export function Topbar() {
  const { currentUser, project, notifications, markNotificationRead } = useEquitask();
  const [showNotifications, setShowNotifications] = useState(false);
  
  const unreadCount = notifications.filter((n: AppNotification) => !n.isRead).length;

  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center">
        <Button variant="ghost" size="icon" className="md:hidden mr-2">
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-semibold hidden md:block">{project.name}</h1>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tasks..."
            className="h-9 w-64 rounded-md border border-input bg-background pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div className="relative">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border border-background"></span>
            )}
          </Button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-background border rounded-lg shadow-lg z-50">
              <div className="p-3 border-b flex justify-between items-center">
                <h3 className="font-semibold text-sm">Notifications</h3>
                <span className="text-xs text-muted-foreground">{unreadCount} unread</span>
              </div>
              <div className="max-h-96 overflow-y-auto w-full">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-sm text-muted-foreground">No notifications</div>
                ) : (
                  notifications.map((notification: AppNotification) => (
                    <div 
                      key={notification.id} 
                      className={`p-3 border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer ${!notification.isRead ? 'bg-primary/5' : ''}`}
                      onClick={() => markNotificationRead(notification.id)}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-semibold text-foreground">{notification.title}</span>
                        {!notification.isRead && <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1"></span>}
                      </div>
                      <p className="text-xs text-muted-foreground text-left">{notification.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <Avatar src={currentUser.avatarUrl} fallback={currentUser.name[0]} size="sm" />
      </div>
    </header>
  );
}
