"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { guestService, Conversation } from '@/lib/api/guestService';
import { Search, Send, User, Bot, Clock, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GuestExperiencePage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    const data = await guestService.getConversations();
    setConversations(data);
    if (data.length > 0 && !activeConv) {
      setActiveConv(data[0]);
    }
    setLoading(false);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim() || !activeConv) return;
    
    await guestService.sendMessage(activeConv.id, reply);
    setReply('');
    await loadConversations();
    
    // Refresh active conversation locally to show new message immediately without waiting for reload if needed, 
    // but loadConversations covers it.
    const updated = await guestService.getConversations();
    setActiveConv(updated.find(c => c.id === activeConv.id) || null);
  };

  return (
    <div className="flex flex-col gap-8 h-[calc(100vh-12rem)]">
      <div>
        <h1 className="text-3xl font-display font-bold tracking-tight text-foreground drop-shadow-sm">Unified Inbox</h1>
        <p className="text-foreground/60 mt-1">Communicate with guests and oversee AI interactions.</p>
      </div>

      <Card className="flex-1 flex overflow-hidden bg-card border-border/50 rounded-[1.25rem] shadow-sm relative overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-border/50 flex flex-col bg-black/20">
          <div className="p-4 border-b border-border/50">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-foreground/50" />
              <Input placeholder="Search guests..." className="pl-9 bg-white/5 border-border/50 text-foreground placeholder:text-foreground/40 focus-visible:ring-primary/50" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-4 text-foreground/50 text-center">Loading...</div>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveConv(conv)}
                  className={cn(
                    "w-full text-left p-4 border-b border-border/50 hover:bg-white/10 transition-colors",
                    activeConv?.id === conv.id ? "bg-white/5 border-l-2 border-l-primary" : ""
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-foreground/90">{conv.guestName}</span>
                    <span className="text-xs text-foreground/50 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {conv.lastActive}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-foreground/60">Room {conv.roomNumber}</span>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-medium",
                      conv.status === 'Human Required' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                      conv.status === 'AI Handling' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    )}>
                      {conv.status}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-transparent">
          {activeConv ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-border/50 flex justify-between items-center bg-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{activeConv.guestName}</h3>
                    <p className="text-xs text-foreground/60">Room {activeConv.roomNumber} • {activeConv.status}</p>
                  </div>
                </div>
                {activeConv.status === 'Human Required' && (
                  <Button variant="outline" className="border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300">
                    <ShieldAlert className="h-4 w-4 mr-2" /> Takeover
                  </Button>
                )}
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeConv.messages.map((msg) => (
                  <div key={msg.id} className={cn(
                    "flex flex-col max-w-[70%]",
                    msg.sender === 'Guest' ? "items-start self-start" : "items-end self-end ml-auto"
                  )}>
                    <div className="flex items-center gap-2 mb-1">
                      {msg.sender === 'AI' && <Bot className="h-3 w-3 text-primary" />}
                      <span className="text-xs text-foreground/50 font-medium">{msg.sender} • {msg.timestamp}</span>
                    </div>
                    <div className={cn(
                      "px-4 py-2 rounded-2xl text-sm shadow-sm",
                      msg.sender === 'Guest' 
                        ? "bg-white/10 text-foreground rounded-tl-sm border border-white/20" 
                        : msg.sender === 'AI'
                          ? "bg-primary/20 text-foreground rounded-tr-sm border border-primary/30"
                          : "bg-primary text-primary-foreground rounded-tr-sm shadow-[0_0_10px_oklch(var(--primary)/0.2)]"
                    )}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 bg-black/20 border-t border-border/50">
                <form onSubmit={handleSend} className="flex gap-2">
                  <Input 
                    placeholder="Type a message to the guest..." 
                    className="flex-1 bg-white/5 border-border/50 text-foreground placeholder:text-foreground/40 focus-visible:ring-primary/50"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                  />
                  <Button type="submit" disabled={!reply.trim()} className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-foreground/50">
              Select a conversation to view details
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
