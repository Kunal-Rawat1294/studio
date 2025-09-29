'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Globe } from 'lucide-react';

type Language = {
  value: string;
  label: string;
};

export function LanguageSelector({ languages }: { languages: Language[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const currentLang = searchParams.get('lang') || 'en';

  const handleLanguageChange = (lang: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('lang', lang);
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-muted-foreground"/>
      <Select value={currentLang} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent>
          {languages.map((lang) => (
            <SelectItem key={lang.value} value={lang.value}>
              {lang.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
