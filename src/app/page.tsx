import { ChatInterface } from "@/components/chat-interface";
import { FaqSidebar } from "@/components/faq-sidebar";
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

export default function Home() {
  return (
    <SidebarProvider>
      <Sidebar>
        <FaqSidebar />
      </Sidebar>
      <SidebarInset>
        <ChatInterface />
      </SidebarInset>
    </SidebarProvider>
  );
}
