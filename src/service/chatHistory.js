'use client';

import { v4 as uuidv4 } from 'uuid';

const CHAT_HISTORY_KEY = 'chat-history';

export const getHistory = () => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const history = localStorage.getItem(CHAT_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (e) {
    return [];
  }
};

const write = (history) => {
  try { localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(history)); } catch (e) { /* storage full or blocked */ }
};

export const saveOrUpdateChat = (messages, chatId) => {
  if (typeof window === 'undefined' || messages.length === 0) {
    return;
  }
  const history = getHistory();

  if (chatId) {
    const chatIndex = history.findIndex((chat) => chat.id === chatId);
    if (chatIndex !== -1) {
      const current = history[chatIndex];
      const updatedChat = {
        ...current,
        messages,
        // A title the user renamed stays; otherwise it follows the first message.
        title: current.customTitle ? current.title : messages[0].text.substring(0, 40),
        timestamp: new Date().toISOString(),
      };
      history.splice(chatIndex, 1);
      history.unshift(updatedChat);
      write(history);
      return chatId;
    }
  }

  const newChat = {
    id: uuidv4(),
    title: messages[0].text.substring(0, 40),
    timestamp: new Date().toISOString(),
    messages,
  };
  write([newChat, ...history]);
  return newChat.id;
};

export const renameChat = (chatId, title) => {
  write(getHistory().map((chat) => (chat.id === chatId ? { ...chat, title, customTitle: true } : chat)));
};

export const deleteChat = (chatId) => {
  if (typeof window === 'undefined') {
    return;
  }
  write(getHistory().filter((chat) => chat.id !== chatId));
};

export const clearHistory = () => write([]);

// "Today", "Yesterday", "Previous 7 days" or "Older", for grouping the sidebar.
export const whenLabel = (iso) => {
  const d = new Date(iso);
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const day = 86400000;
  if (d >= start) return 'Today';
  if (d >= new Date(start - day)) return 'Yesterday';
  if (d >= new Date(start - 7 * day)) return 'Previous 7 days';
  return 'Older';
};
