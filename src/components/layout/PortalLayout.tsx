import { ReactNode } from "react";
import { AppSidebar } from "./AppSidebar";
import { TopBar } from "./TopBar";

type PortalType = "hospital" | "backoffice" | "hr" | "employee";

interface PortalLayoutProps {
  children: ReactNode;
  portalType: PortalType;
}

export function PortalLayout({ children, portalType }: PortalLayoutProps) {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <AppSidebar portalType={portalType} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto p-4 fluent-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
