import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Search,
  FileText,
  ClipboardList,
  Settings,
  Users,
  BarChart3,
  Bell,
  CreditCard,
  Building2,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  Shield,
  Wallet,
  FileCheck,
  AlertCircle,
  HeartPulse,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type PortalType = "hospital" | "backoffice" | "hr" | "employee";

interface SidebarProps {
  portalType: PortalType;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
}

const portalConfigs: Record<PortalType, { title: string; items: NavItem[] }> = {
  hospital: {
    title: "Hospital Portal",
    items: [
      { title: "แดชบอร์ด", href: "/hospital", icon: LayoutDashboard },
      { title: "ตรวจสอบสิทธิ์", href: "/hospital/eligibility", icon: Search },
      { title: "ส่งเคลม", href: "/hospital/claims", icon: FileText },
      { title: "ตั้งค่า", href: "/hospital/settings", icon: Settings },
    ],
  },
  backoffice: {
    title: "Back Office",
    items: [
      { title: "แดชบอร์ด", href: "/backoffice", icon: LayoutDashboard },
      { title: "ค้นหาสมาชิก", href: "/backoffice/members", icon: Search },
      { title: "สร้างเคลม", href: "/backoffice/claim-wizard", icon: FileText },
      { title: "เคสรออนุมัติ", href: "/backoffice/pending", icon: AlertCircle, badge: 12 },
      { title: "พิจารณาเคลม", href: "/backoffice/adjudication", icon: FileCheck },
      { title: "ตั้งค่าแผน", href: "/backoffice/plans", icon: Shield },
      { title: "ตรวจจับทุจริต", href: "/backoffice/fraud", icon: AlertCircle },
      { title: "รายงาน", href: "/backoffice/reports", icon: BarChart3 },
      { title: "ตั้งค่า", href: "/backoffice/settings", icon: Settings },
      { title: "Design System", href: "/backoffice/design-system", icon: HeartPulse },
    ],
  },
  hr: {
    title: "HR Portal",
    items: [
      { title: "แดชบอร์ด", href: "/hr", icon: LayoutDashboard },
      { title: "จัดการพนักงาน", href: "/hr/employees", icon: Users },
      { title: "รายงานการใช้สิทธิ์", href: "/hr/usage", icon: BarChart3 },
      { title: "เอกสารครอบครัว", href: "/hr/documents", icon: FileText },
      { title: "ตั้งค่า", href: "/hr/settings", icon: Settings },
    ],
  },
  employee: {
    title: "Employee",
    items: [
      { title: "หน้าหลัก", href: "/employee", icon: LayoutDashboard },
      { title: "บัตรสุขภาพ", href: "/employee/card", icon: CreditCard },
      { title: "วงเงินของฉัน", href: "/employee/wallet", icon: Wallet },
      { title: "เบิกค่ารักษา", href: "/employee/reimburse", icon: FileText },
      { title: "ประวัติการรักษา", href: "/employee/history", icon: ClipboardList },
    ],
  },
};

const portalColors: Record<PortalType, string> = {
  hospital: "bg-hospital",
  backoffice: "bg-backoffice",
  hr: "bg-hr",
  employee: "bg-employee",
};

export function AppSidebar({ portalType }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const config = portalConfigs[portalType];

  return (
    <aside
      className={cn(
        "flex flex-col h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-200",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Header */}
      <div className="flex items-center h-14 px-4 border-b border-sidebar-border">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center w-full")}>
          <div className={cn("w-8 h-8 rounded-md flex items-center justify-center", portalColors[portalType])}>
            <Building2 className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-sidebar-foreground">
                {config.title}
              </span>
              <span className="text-xs text-sidebar-foreground/60">
                BenefitCare
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 fluent-scrollbar">
        <ul className="space-y-1">
          {config.items.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                    "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isActive && "bg-sidebar-accent text-sidebar-primary",
                    collapsed && "justify-center px-2"
                  )}
                >
                  <item.icon className={cn("w-4 h-4 shrink-0", isActive && "text-sidebar-primary")} />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge variant="destructive" className="h-5 min-w-5 text-[10px]">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute top-0 right-0 w-2 h-2 bg-destructive rounded-full" />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "w-full text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
            collapsed && "px-2"
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4 mr-2" />
              <span>ย่อเมนู</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
