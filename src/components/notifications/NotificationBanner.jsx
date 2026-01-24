import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/AuthContext'
import { X, Bell } from 'lucide-react'
// Notification sound - replace with actual sound file
// const notificationSound = '/sounds/notification.mp3'

const NotificationBanner = () => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [soundEnabled, setSoundEnabled] = useState(true)

  useEffect(() => {
    if (!user) return

    // Load unread notifications
    const loadNotifications = async () => {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_read', false)
        .order('created_at', { ascending: false })
        .limit(5)

      if (!error && data) {
        setNotifications(data)
      }
    }

    loadNotifications()

    // Subscribe to new notifications
    const channel = supabase
      .channel('notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setNotifications((prev) => [payload.new, ...prev])
          
          // Play sound if enabled
          if (soundEnabled) {
            try {
              // Use a simple beep sound or load from public folder
              const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZijYIG2m98OScTgwOUKjj8LZjHAY4kdfyzHksBSR3x/DdkEAKFF606euoVRQKRp/g8r5sIQUrgc7y2Yo2CBtpvfDknE4MDlCo4/C2YxwGOJHX8sx5LAUkd8fw3ZBACg==')
              audio.volume = 0.3
              audio.play().catch(() => {
                // Ignore audio play errors (user interaction required in some browsers)
              })
            } catch (error) {
              console.error('Error playing notification sound:', error)
            }
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, soundEnabled])

  const markAsRead = async (notificationId) => {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)

    if (!error) {
      setNotifications((prev) =>
        prev.filter((n) => n.id !== notificationId)
      )
    }
  }

  const dismissNotification = (notificationId) => {
    markAsRead(notificationId)
  }

  if (notifications.length === 0) return null

  return (
    <div className="mb-6 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start justify-between gap-4 animate-slide-down"
        >
          <div className="flex items-start gap-3 flex-1">
            <Bell className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-blue-900 mb-1">
                {notification.title}
              </h4>
              {notification.message && (
                <p className="text-sm text-blue-700">{notification.message}</p>
              )}
            </div>
          </div>
          <button
            onClick={() => dismissNotification(notification.id)}
            className="text-blue-600 hover:text-blue-800 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      ))}
    </div>
  )
}

export default NotificationBanner
