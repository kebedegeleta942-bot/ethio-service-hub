import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Send, Phone, CheckCheck } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const ProviderMessagesPage: React.FC = () => {
  const { user } = useAuth();
  const { conversations, messages, sendMessage, markConversationAsRead } = useData();

  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id || 'conv_1');
  const [inputText, setInputText] = useState('');

  const activeConversation = conversations.find(c => c.id === activeConvId) || conversations[0];
  const activeMessages = messages[activeConvId] || [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendMessage(
      activeConvId,
      inputText.trim(),
      user?.id || 'user_prov_1',
      user?.name || 'Abebe Kebede',
      'provider'
    );
    setInputText('');
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden h-[calc(100vh-12rem)] min-h-[500px] flex text-left">
      {/* Left Column: Conversations */}
      <div className="w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Customer Inquiries</h2>
          <p className="text-xs text-slate-400">Direct chats with job requesters</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => {
                setActiveConvId(conv.id);
                markConversationAsRead(conv.id);
              }}
              className={`w-full p-4 text-left flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer ${
                activeConvId === conv.id ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''
              }`}
            >
              <img
                src={conv.participantAvatar}
                alt={conv.participantName}
                className="w-11 h-11 rounded-full object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {conv.participantName}
                  </h4>
                  <span className="text-[10px] text-slate-400">{conv.lastMessageTime}</span>
                </div>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Chat Feed */}
      <div className="flex-1 flex flex-col">
        {activeConversation && (
          <>
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {activeConversation.participantName}
                </h3>
                <span className="text-xs text-emerald-600 font-medium">Customer in Adama</span>
              </div>
              <a
                href="tel:+251911234567"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-slate-50"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
              {activeMessages.map(msg => {
                const isMe = msg.senderRole === 'provider';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-md p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                        isMe
                          ? 'bg-amber-600 text-white rounded-br-xs'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                      <span>{msg.timestamp}</span>
                      {isMe && <CheckCheck className="w-3 h-3 text-amber-500" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900">
              <input
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Type reply to customer..."
                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-900 dark:text-white"
              />
              <Button type="submit" variant="secondary" size="md" rightIcon={<Send className="w-4 h-4" />}>
                Send
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
