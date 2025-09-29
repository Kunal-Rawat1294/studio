import { type Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Bot, User, AlertTriangle } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"


export function ChatMessage({ message }: { message: Message }) {
  const { role, content, isLoading, source, isFallback } = message;
  const isAssistant = role === 'assistant';

  if (isLoading) {
    return (
      <div className="flex items-start gap-4">
        <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary">
                <Bot />
            </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2 pt-1">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-start gap-4',
        !isAssistant && 'flex-row-reverse'
      )}
    >
      <Avatar>
        <AvatarFallback className={cn(
            isAssistant ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
        )}>
            {isAssistant ? <Bot /> : <User />}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn(
          'flex-1 space-y-2 rounded-lg px-4 py-3',
          isAssistant
            ? 'bg-secondary'
            : 'bg-primary text-primary-foreground'
        )}
      >
        <p className="whitespace-pre-wrap">{content}</p>
        {source && (
          <div className="pt-2">
            <Badge variant="outline">Source: {source}</Badge>
          </div>
        )}
        {isFallback && content && (
           <div className="pt-4 flex items-center gap-4">
            <Button variant="destructive">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Contact Admin
            </Button>
            <p className="text-xs text-muted-foreground">
                We couldn't find a reliable answer for your query.
            </p>
           </div>
        )}
      </div>
    </div>
  );
}
