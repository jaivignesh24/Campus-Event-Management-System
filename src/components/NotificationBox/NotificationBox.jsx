import React from 'react';
import { Bell, Info, CheckCircle, AlertTriangle } from 'lucide-react';

const NotificationBox = () => {
  const notifications = [
    { id: 1, title: 'Event Reminder', text: 'Hackathon starts in 2 hours!', type: 'info', time: '5m ago' },
    { id: 2, title: 'New Achievement', text: 'You earned "Social Butterfly" badge.', type: 'success', time: '1h ago' },
    { id: 3, title: 'Club Update', text: 'Photography club changed venue.', type: 'warning', time: '3h ago' },
  ];

  return (
    <div className="glass-card p-6 h-full border-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Bell size={20} className="text-primary" /> Notifications
        </h3>
        <span className="text-xs bg-primary/20 text-primary-light px-2 py-1 rounded-md">3 New</span>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div key={notif.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all cursor-pointer group">
            <div className="flex gap-4">
              <div className="mt-1">
                {notif.type === 'info' && <Info size={18} className="text-blue-400" />}
                {notif.type === 'success' && <CheckCircle size={18} className="text-green-400" />}
                {notif.type === 'warning' && <AlertTriangle size={18} className="text-yellow-400" />}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-white group-hover:text-primary-light transition-colors">{notif.title}</h4>
                  <span className="text-[10px] text-gray-500 uppercase">{notif.time}</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{notif.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-3 border border-white/10 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
        View All Notifications
      </button>
    </div>
  );
};

export default NotificationBox;
