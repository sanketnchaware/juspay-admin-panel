import React, { useState } from "react";
import {
  Bell,
  User,
  UserPlus,
  Wifi,
  Activity,
  Bug,
  Download,
  Database,
  Trash2,
  Users,
  X,
} from "lucide-react";

const NotificationPanel = () => {
  const notifications = [
    {
      id: 1,
      icon: <Bug className="w-5 h-5  " />,
      title: "You have a bug that needs...",
      time: "Just now",
      type: "bug",
    },
    {
      id: 2,
      icon: <UserPlus className="w-5 h-5 " />,
      title: "New user registered",
      time: "59 minutes ago",
      type: "user",
    },
    {
      id: 3,
      icon: <Bug className="w-5 h-5 " />,
      title: "You have a bug that needs...",
      time: "12 hours ago",
      type: "bug",
    },
    {
      id: 4,
      icon: <Wifi className="w-5 h-5 " />,
      title: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
      type: "subscription",
    },
  ];

  const activities = [
    {
      id: 1,
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      title: "You have a bug that needs...",
      time: "Just now",
      type: "bug",
    },
    {
      id: 2,
      avatar:
        "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      title: "Released a new version",
      time: "59 minutes ago",
      type: "release",
    },
    {
      id: 3,
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      title: "Submitted a bug",
      time: "12 hours ago",
      type: "bug-submit",
    },
    {
      id: 4,
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      title: "Modified a data in Page X",
      time: "Today, 11:59 AM",
      type: "data-modify",
    },
    {
      id: 5,
      avatar:
        "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      title: "Deleted a page in Project X",
      time: "Feb 2, 2023",
      type: "delete",
    },
  ];

  const contacts = [
    {
      id: 1,
      name: "Natali Craig",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      online: true,
    },
    {
      id: 2,
      name: "Drew Cano",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      online: false,
    },
    {
      id: 3,
      name: "Orlando Diggs",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      online: true,
    },
  ];

  const NotificationItem = ({ notification }) => (
    <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 cursor-pointer ">
      <div className="flex-shrink-0 mt-1 bg-primaryPurple p-1.5 rounded-xl">
        {notification.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {notification.title}
        </p>
        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
      </div>
    </div>
  );

  const ActivityItem = ({ activity }) => (
    <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 cursor-pointer ">
      <div className="flex-shrink-0">
        <img
          className="w-8 h-8 rounded-full"
          src={activity.avatar}
          alt="User avatar"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {activity.title}
        </p>
        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
      </div>
    </div>
  );

  const ContactItem = ({ contact }) => (
    <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 cursor-pointer ">
      <div className="relative flex-shrink-0">
        <img
          className="w-8 h-8 rounded-full"
          src={contact.avatar}
          alt={contact.name}
        />
        <div
          className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
            contact.online ? "bg-green-500" : "bg-gray-400"
          }`}
        ></div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {contact.name}
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Main Content */}

      {/* Notification Panel */}

      <div className="w-80 bg-white shadow-xl border-l border-gray-200 flex flex-col">
        {/* Header */}

        <div className="flex-1 overflow-y-auto">
          {/* Notifications Section */}
          <div className="">
            <h3 className="text-sm font-semibold text-gray-700 p-4 pb-2">
              Notifications
            </h3>
            <div>
              {notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                />
              ))}
            </div>
          </div>

          {/* Activities Section */}
          <div className="">
            <h3 className="text-sm font-semibold text-gray-700 p-4 pb-2">
              Activities
            </h3>
            <div>
              {activities.map((activity) => (
                <ActivityItem key={activity.id} activity={activity} />
              ))}
            </div>
          </div>

          {/* Contacts Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 p-4 pb-2">
              Contacts
            </h3>
            <div>
              {contacts.map((contact) => (
                <ContactItem key={contact.id} contact={contact} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
