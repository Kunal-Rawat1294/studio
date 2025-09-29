
'use client';

import { ChatInterface } from "@/components/chat-interface";
import { FaqSidebar } from "@/components/faq-sidebar";
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");

  const handleFaqSelect = (question: string) => {
    setInput(question);
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <FaqSidebar onFaqSelect={handleFaqSelect} />
      </Sidebar>
      <SidebarInset>
        <ChatInterface
          input={input}
          setInput={setInput}
        />
      </SidebarInset>
    </SidebarProvider>
  );
}
