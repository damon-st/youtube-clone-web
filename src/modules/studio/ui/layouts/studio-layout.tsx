import { SidebarProvider } from "@/components/ui/sidebar";
import { ReactNode } from "react";
import StudioNavbar from "@/modules/studio/ui/components/studio-navbar";
import StudioSidebar from "@/modules/studio/ui/components/studio-sidebar";

type Props = {
  children: ReactNode;
};

export default function StudioLayout({ children }: Props) {
  return (
    <SidebarProvider>
      <div className="w-full">
        <StudioNavbar />
        <div className="flex min-h-screen pt-[4rem]">
          <StudioSidebar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
