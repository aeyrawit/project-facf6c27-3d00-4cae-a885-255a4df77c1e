import { Bell, Search, User, ChevronDown, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopBarProps {
  userName?: string;
  userRole?: string;
  organizationName?: string;
  notificationCount?: number;
}

export function TopBar({
  userName = "สมชาย ใจดี",
  userRole = "Hospital Admin",
  organizationName = "โรงพยาบาลกรุงเทพ",
  notificationCount = 5,
}: TopBarProps) {
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left Section - Search */}
      <div className="flex items-center gap-4 flex-1">
        <div className="search-bar max-w-md w-full">
          <Search className="w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="ค้นหา... (Ctrl+K)"
            className="border-0 bg-transparent h-full focus-visible:ring-0 px-0"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative rounded-full">
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {notificationCount > 9 ? "9+" : notificationCount}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 rounded-2xl">
            <DropdownMenuLabel className="flex items-center justify-between">
              การแจ้งเตือน
              <Badge variant="default" className="text-[10px]">
                {notificationCount} ใหม่
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-64 overflow-y-auto">
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-destructive rounded-full" />
                  <span className="font-semibold text-sm">Pre-auth เร่งด่วน</span>
                </div>
                <span className="text-xs text-muted-foreground pl-4">
                  เคส #12345 รอการอนุมัติ - SLA เหลือ 2 ชม.
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-warning rounded-full" />
                  <span className="font-semibold text-sm">เอกสารเพิ่มเติม</span>
                </div>
                <span className="text-xs text-muted-foreground pl-4">
                  เคส #12340 ต้องการใบรับรองแพทย์
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-success rounded-full" />
                  <span className="font-semibold text-sm">อนุมัติแล้ว</span>
                </div>
                <span className="text-xs text-muted-foreground pl-4">
                  เคส #12338 อนุมัติ 15,000 บาท
                </span>
              </DropdownMenuItem>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-center text-sm text-primary font-medium justify-center rounded-xl">
              ดูทั้งหมด
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 h-11 px-3 rounded-full">
              <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-sm font-semibold leading-none">{userName}</span>
                <span className="text-[11px] text-muted-foreground">{organizationName}</span>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="font-semibold">{userName}</span>
                <span className="text-xs font-normal text-muted-foreground">{userRole}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="rounded-xl py-2.5">
              <User className="w-4 h-4 mr-2" />
              โปรไฟล์
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive rounded-xl py-2.5">
              <LogOut className="w-4 h-4 mr-2" />
              ออกจากระบบ
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
