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
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Wallet,
  FileCheck,
  AlertCircle,
  HeartPulse,
  Shield,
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
      { title: "OPD", href: "/hospital/opd", icon: HeartPulse },
      { title: "IPD / Pre-auth", href: "/hospital/ipd", icon: ClipboardList, badge: 3 },
      { title: "ส่งเคลม", href: "/hospital/claims", icon: FileText },
      { title: "ตั้งค่า", href: "/hospital/settings", icon: Settings },
    ],
  },
  backoffice: {
    title: "Back Office",
    items: [
      { title: "แดชบอร์ด", href: "/backoffice", icon: LayoutDashboard },
      { title: "เคสรออนุมัติ", href: "/backoffice/pending", icon: AlertCircle, badge: 12 },
      { title: "พิจารณาเคลม", href: "/backoffice/adjudication", icon: FileCheck },
      { title: "ตั้งค่าแผน", href: "/backoffice/plans", icon: Shield },
      { title: "ตรวจจับทุจริต", href: "/backoffice/fraud", icon: AlertCircle },
      { title: "รายงาน", href: "/backoffice/reports", icon: BarChart3 },
      { title: "ตั้งค่า", href: "/backoffice/settings", icon: Settings },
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
        "flex flex-col h-screen bg-card border-r border-border transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center h-16 px-4 border-b border-border">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center w-full")}>
          <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shadow-elevation-2", portalColors[portalType])}>
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold">
                {config.title}
              </span>
              <span className="text-xs text-muted-foreground">
                BenefitCare
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
        <ul className="space-y-1">
          {config.items.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all",
                    "hover:bg-secondary",
                    isActive && "bg-primary/15 text-primary",
                    collapsed && "justify-center px-3"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 shrink-0", isActive && "text-primary")} />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge variant="filled-destructive" className="h-5 min-w-5 text-[10px]">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className={cn("w-full rounded-2xl", collapsed && "px-3")}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5 mr-2" />
              <span>ย่อเมนู</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
