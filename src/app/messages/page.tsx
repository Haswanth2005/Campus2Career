'use client';

import { useState, useRef, useEffect } from 'react';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardTopBar from '@/components/layout/DashboardTopBar';

const conversations = [
  { id: 1, name: 'Dr. Sarah Chen', subtitle: 'Faculty Mentor', lastMsg: 'I reviewed your proposal — it looks great!', time: '2m ago', unread: 2, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNRwTKzGzBMMfqdL0--CjSTSx6xknlkmDKl_v7TwCaBzO67mWFa9KtK-u7FOZ0J39Z0MaxQwMY2kwAxDNGSrEW63V373sypsiXzxDpsb5ixATY2wl7Nz7YVg4sweX00g8gXY_nIar_QfbHN3OGdv00BuPLlZ-aB-AORF8mrId43thJ-Tsx8H8_Mb4YM0XCx3IQAetk_1HxfV2kp2R_X_ySjxjdM1ek2zarCzVzhhlITmBFM5kuUkLwUFYSzV7_atrjRqKSfxBjFYY', online: true },
  { id: 2, name: 'Adobe Hiring Team', subtitle: 'Recruiter', lastMsg: 'We would love to schedule an interview...', time: '1h ago', unread: 1, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARRAFqycRGTCFZr2Bkj_bZdm0h3ZE-rbKTBVOy9NcFtR1VcqWJEepZ1_VH_TH6D44EkjxV6x2M_JGqWckEqttsposwy7ZTRK9E5wlWAKZIPGcda_jjRlrVWcIZJPnqdZN8KLZb0SnutfNhLsBketPZQ1lDMBXYLqGb1n91573Msz8hwQ2V4Wg0PV-lB7gDi-yPafgm0FHhrMcwg1FG3wm7IODIzVRKIxKRzzPvTinQCSDjKzNTEmOT7hl1oKhzeVHSvJvyR03Mkck' },
  { id: 3, name: 'Study Group', subtitle: '5 members', lastMsg: "Rahul: Let's meet at 3pm in the library", time: '3h ago', unread: 0, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACMU09XT84vgVWmCKucmOoe1Z1eyVTypioanef7sxNRiy2qiuyWWR2anTWjYx94R93O54TNpdGjwCBvSQyrnSBAPoy1n1k_-KonA1R9CwJpgdjDFlBu9WPVe6lf_LkWatt5uqDHE_ePCd16vjfcKiO6wirZP-2xZewgpXR8s5vHbVyuFccv1U1agABcLS2EbJYD-bbLGQYol600WRzqsMRyU8UGIV9ZFEytnRD5U4EB41DWYGFGjfBL01LPGaLIAV5wBeki98fc2A' },
];

const initialMessages = [
  { id: 1, sender: 'them', text: "Hi Alex! I reviewed your internship proposal for the Adobe position. It looks really solid!", time: '2:30 PM' },
  { id: 2, sender: 'them', text: "I think you should emphasize your UX research experience more in the cover letter.", time: '2:31 PM' },
  { id: 3, sender: 'me', text: "Thank you Dr. Chen! I'll update the research section. Should I include the usability study from last semester?", time: '2:33 PM' },
  { id: 4, sender: 'them', text: "Absolutely — that's exactly the kind of hands-on experience they're looking for. Also, don't forget to submit your logbook entry by Friday.", time: '2:35 PM' },
];

export default function MessagesPage() {
  const [selected, setSelected] = useState(0);
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [unreadCounts, setUnreadCounts] = useState(conversations.map(c => c.unread));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSelectConversation = (index: number) => {
    setSelected(index);
    // Clear unread count for selected conversation
    setUnreadCounts(prev => prev.map((count, i) => i === index ? 0 : count));
  };

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    
    setMessages(prev => [
      ...prev,
      { id: Date.now(), sender: 'me', text, time: timeStr },
    ]);
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen flex flex-col">
        <DashboardTopBar showSearch={false} />
        <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
          {/* Conversation List */}
          <div className="w-80 border-r border-surface-container bg-white flex flex-col shrink-0">
            <div className="p-4 border-b border-slate-100">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                <input className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-50 border-none text-sm focus:ring-2 focus:ring-primary-fixed outline-none" placeholder="Search messages..." />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((c, i) => (
                <button key={c.id} onClick={() => handleSelectConversation(i)} className={`w-full flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors text-left ${selected === i ? 'bg-primary-container/10 border-l-4 border-primary' : 'border-l-4 border-transparent'}`}>
                  <div className="relative shrink-0">
                    <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                    {c.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center"><span className="font-bold text-sm text-slate-900 truncate">{c.name}</span><span className="text-[10px] text-slate-400 shrink-0 ml-1">{c.time}</span></div>
                    <p className="text-xs text-slate-500 truncate">{c.lastMsg}</p>
                  </div>
                  {unreadCounts[i] > 0 && <div className="w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0">{unreadCounts[i]}</div>}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-surface-container-low/30 min-w-0">
            <div className="px-8 py-4 bg-white border-b border-slate-100 flex items-center gap-4 shrink-0">
              <img src={conversations[selected].avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-bold text-sm text-slate-900">{conversations[selected].name}</p>
                <p className="text-xs text-slate-500">{conversations[selected].subtitle}</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : ''}`}>
                  <div className={`max-w-[70%] p-4 rounded-2xl ${m.sender === 'me' ? 'bg-primary text-white rounded-br-sm' : 'bg-white text-slate-900 rounded-bl-sm shadow-sm'}`}>
                    <p className="text-sm">{m.text}</p>
                    <p className={`text-[10px] mt-2 ${m.sender === 'me' ? 'text-white/60' : 'text-slate-400'}`}>{m.time}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="px-8 py-4 bg-white border-t border-slate-100 shrink-0">
              <div className="flex items-center gap-4">
                <button className="p-2 text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">attach_file</span></button>
                <input
                  className="flex-1 bg-slate-50 border-none rounded-full px-5 py-3 text-sm focus:ring-2 focus:ring-primary-fixed outline-none"
                  placeholder="Type a message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="p-3 bg-primary text-white rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
