
'use client';

import { categories, faqs, languages } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { Filter, Search } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { LanguageSelector } from './language-selector';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

interface FaqSidebarComponentProps {
  onFaqSelect: (question: string) => void;
}

function FaqSidebarComponent({ onFaqSelect }: FaqSidebarComponentProps) {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'en';
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredFaqs = faqs
    .filter((faq) => {
      if (activeCategory && faq.category !== activeCategory) {
        return false;
      }
      const translation = faq.translations.find((t) => t.language === lang);
      if (!translation) return false;
      if (
        searchTerm &&
        !translation.question.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .map((faq) => ({
      ...faq,
      displayQuestion:
        faq.translations.find((t) => t.language === lang)?.question ||
        faq.translations.find((t) => t.language === 'en')?.question,
    }));

  return (
    <div className="flex flex-col h-full bg-background dark:bg-card">
      <header className="p-4 border-b">
        <h1 className="text-xl font-bold font-headline text-foreground">FAQ Chat</h1>
        <p className="text-sm text-muted-foreground">Student Help Center</p>
      </header>

      <div className="p-4 space-y-4">
        <LanguageSelector languages={languages} />
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search FAQs..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <Separator />

      <div className="p-4">
        <h2 className="text-sm font-semibold text-muted-foreground flex items-center mb-2">
            <Filter className="w-4 h-4 mr-2" />
            Categories
        </h2>
        <div className="flex flex-wrap gap-2">
            <Button
                variant={!activeCategory ? 'secondary' : 'ghost'}
                size="sm"
                className="rounded-full"
                onClick={() => setActiveCategory(null)}
            >
                All
            </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'secondary' : 'ghost'}
              size="sm"
              className="rounded-full"
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              className="p-3 rounded-lg hover:bg-secondary cursor-pointer"
              onClick={() => onFaqSelect(faq.displayQuestion || '')}
            >
              <p className="font-medium text-sm text-foreground">{faq.displayQuestion}</p>
              <Badge variant="outline" className="mt-2 capitalize">{faq.category}</Badge>
            </div>
          ))}
          {filteredFaqs.length === 0 && (
             <p className="text-sm text-muted-foreground text-center p-8">No FAQs found.</p>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

interface FaqSidebarProps {
  onFaqSelect: (question: string) => void;
}

export function FaqSidebar({ onFaqSelect }: FaqSidebarProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // You can render a placeholder or loading state here on the server.
    return (
        <div className="flex flex-col h-full bg-background dark:bg-card">
            <header className="p-4 border-b">
                <h1 className="text-xl font-bold font-headline text-foreground">FAQ Chat</h1>
                <p className="text-sm text-muted-foreground">Student Help Center</p>
            </header>
        </div>
    );
  }

  return <FaqSidebarComponent onFaqSelect={onFaqSelect} />;
}
