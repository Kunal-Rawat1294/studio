
'use client';

import { getAiAnswer } from '@/lib/actions';
import { type Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Send } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { ChatMessage } from './chat-message';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Textarea } from './ui/textarea';
import { SidebarTrigger } from './ui/sidebar';

interface ChatInterfaceProps {
  input: string;
  setInput: (input: string) => void;
}

export function ChatInterface({ input, setInput }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'en';

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await getAiAnswer(input, lang);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse.content,
        source: aiResponse.source,
        faqId: aiResponse.faqId,
        isFallback: aiResponse.isFallback,
      };
      setMessages((prev) =>
        prev.filter((msg) => !msg.isLoading).concat(assistantMessage)
      );
    } catch (error) {
       const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Sorry, I couldn't process your request. Please try again.",
        isFallback: true,
      };
      setMessages((prev) =>
        prev.filter((msg) => !msg.isLoading).concat(errorMessage)
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center gap-4 p-4 border-b">
        <SidebarTrigger />
        <h2 className="text-lg font-semibold">Chat</h2>
      </header>
      <ScrollArea className="flex-1 p-4 md:p-6" ref={scrollAreaRef}>
        <div className="max-w-3xl mx-auto w-full space-y-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-220px)] text-center">
                <div className="p-4 rounded-full bg-primary/10 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 22a10 10 0 0 0 10-10H2a10 10 0 0 0 10 10Z"/><path d="M12 2a10 10 0 0 0-10 10h20A10 10 0 0 0 12 2Z"/><path d="M12 12a4 4 0 0 0 0 0Z"/></svg>
                </div>
              <h1 className="text-3xl font-bold font-headline text-foreground">
                FAQ Chat
              </h1>
              <p className="text-muted-foreground mt-2">
                Ask me anything about notices, scholarships, and more.
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))
          )}
        </div>
      </ScrollArea>
      <div className="border-t bg-background p-4 md:p-6">
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto w-full flex items-start gap-4"
        >
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask a question in ${
              new Intl.DisplayNames([lang], { type: 'language' }).of(lang) || 'English'
            }...`}
            className="flex-1 resize-none bg-secondary border-none focus-visible:ring-1 focus-visible:ring-ring"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as any);
              }
            }}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
