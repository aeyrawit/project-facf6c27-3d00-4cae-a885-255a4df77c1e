import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WalletCard } from "@/components/dashboard/WalletCard";
import {
  CreditCard,
  FileText,
  History,
  Users,
  ChevronRight,
  QrCode,
  Camera,
  Heart,
  Stethoscope,
  Smile,
  Bell,
  User,
  LogOut,
  Menu,
} from "lucide-react";
import { Wallet } from "@/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Mock data
const mockWallets: Wallet[] = [
  {
    id: "1",
    walletType: "INDIVIDUAL",
    benefitType: "OPD",
    totalLimit: 30000,
    usedAmount: 12500,
    reservedAmount: 0,
    availableBalance: 17500,
    memberIds: ["M001"],
    policyYear: "2567",
  },
  {
    id: "2",
    walletType: "SHARED",
    benefitType: "IPD",
    totalLimit: 500000,
    usedAmount: 85000,
    reservedAmount: 50000,
    availableBalance: 365000,
    memberIds: ["M001", "M002", "M003"],
    policyYear: "2567",
  },
  {
    id: "3",
    walletType: "INDIVIDUAL",
    benefitType: "DENTAL",
    totalLimit: 10000,
    usedAmount: 8500,
    reservedAmount: 0,
    availableBalance: 1500,
    memberIds: ["M001"],
    policyYear: "2567",
  },
];

const familyMembers = [
  { id: "M001", name: "สมชาย ใจดี", relationship: "ตัวเอง", isActive: true },
  { id: "M002", name: "สมหญิง ใจดี", relationship: "คู่สมรส", isActive: false },
  { id: "M003", name: "น้องหนู ใจดี", relationship: "บุตร", isActive: false },
];

export default function EmployeeDashboard() {
  const [selectedMember, setSelectedMember] = useState(familyMembers[0]);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-card shadow-elevation-1">
        <div className="flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-employee flex items-center justify-center shadow-elevation-2">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">BenefitCare</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-destructive rounded-full" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>เมนู</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-2">
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                    <CreditCard className="w-5 h-5" />
                    บัตรสุขภาพ
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                    <FileText className="w-5 h-5" />
                    เบิกค่ารักษา
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                    <History className="w-5 h-5" />
                    ประวัติการรักษา
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                    <User className="w-5 h-5" />
                    โปรไฟล์
                  </Button>
                  <hr className="my-4" />
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-destructive">
                    <LogOut className="w-5 h-5" />
                    ออกจากระบบ
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="pb-24 px-4 pt-6 max-w-lg mx-auto space-y-5">
        {/* Family Switcher */}
        <Card variant="elevated">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{selectedMember.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedMember.relationship}
                  </p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="tonal" size="sm" className="gap-2">
                    <Users className="w-4 h-4" />
                    สลับคน
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {familyMembers.map((member) => (
                    <DropdownMenuItem
                      key={member.id}
                      onClick={() => setSelectedMember(member)}
                      className="gap-3 py-3"
                    >
                      <User className="w-5 h-5" />
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {member.relationship}
                        </p>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>

        {/* Digital Health Card Preview */}
        <Card variant="surface-high" className="bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground overflow-hidden">
          <CardContent className="p-5 relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary-foreground/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-foreground/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs opacity-80">บัตรสุขภาพดิจิทัล</p>
                  <p className="font-bold text-xl">{selectedMember.name}</p>
                </div>
                <div className="w-14 h-14 bg-primary-foreground rounded-2xl flex items-center justify-center shadow-elevation-3">
                  <QrCode className="w-9 h-9 text-primary" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs opacity-70">เลขสมาชิก</p>
                  <p className="font-mono font-medium">M-2024-001234</p>
                </div>
                <div>
                  <p className="text-xs opacity-70">แผนประกัน</p>
                  <p className="font-medium">Gold Plan</p>
                </div>
              </div>
              
              <div className="mt-5 pt-4 border-t border-primary-foreground/20 flex justify-between items-center">
                <div className="text-xs">
                  <span className="opacity-70">หมดอายุ: </span>
                  <span className="font-medium">31 ธ.ค. 2567</span>
                </div>
                <Badge className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 border-0">
                  Active
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="secondary"
            className="flex-col h-auto py-5 gap-3 rounded-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xs font-medium">แสดงบัตร</span>
          </Button>
          <Button
            variant="secondary"
            className="flex-col h-auto py-5 gap-3 rounded-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-success/15 flex items-center justify-center">
              <Camera className="w-6 h-6 text-success" />
            </div>
            <span className="text-xs font-medium">เบิกเงินสด</span>
          </Button>
          <Button
            variant="secondary"
            className="flex-col h-auto py-5 gap-3 rounded-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-warning/15 flex items-center justify-center">
              <History className="w-6 h-6 text-warning" />
            </div>
            <span className="text-xs font-medium">ประวัติ</span>
          </Button>
        </div>

        {/* Wallet Summary */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">วงเงินของฉัน</h2>
            <Button variant="text" size="sm" className="text-primary gap-1">
              ดูทั้งหมด
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          
          {mockWallets.map((wallet) => (
            <WalletCard key={wallet.id} wallet={wallet} />
          ))}
        </div>

        {/* Recent Claims */}
        <Card variant="elevated">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">ธุรกรรมล่าสุด</CardTitle>
              <Button variant="text" size="sm" className="text-primary">
                ดูทั้งหมด
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                date: "15 ม.ค. 67",
                hospital: "รพ.กรุงเทพ",
                type: "OPD",
                amount: 2500,
                status: "จ่ายแล้ว",
                icon: Stethoscope,
              },
              {
                date: "10 ม.ค. 67",
                hospital: "ทันตกรรม ABC",
                type: "Dental",
                amount: 3500,
                status: "จ่ายแล้ว",
                icon: Smile,
              },
              {
                date: "5 ม.ค. 67",
                hospital: "รพ.รามา",
                type: "OPD",
                amount: 1800,
                status: "จ่ายแล้ว",
                icon: Stethoscope,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{item.hospital}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.date} • {item.type}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">
                    ฿{item.amount.toLocaleString()}
                  </p>
                  <Badge variant="approved" className="text-[10px]">
                    {item.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-elevation-3 safe-area-inset-bottom">
        <div className="max-w-lg mx-auto grid grid-cols-4 gap-1 p-2">
          {[
            { icon: Heart, label: "หน้าหลัก", active: true },
            { icon: CreditCard, label: "บัตร", active: false },
            { icon: FileText, label: "เบิก", active: false },
            { icon: User, label: "โปรไฟล์", active: false },
          ].map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className={`flex-col h-auto py-2.5 gap-1 rounded-2xl ${
                item.active ? "text-primary bg-primary/10" : "text-muted-foreground"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[11px] font-medium">{item.label}</span>
            </Button>
          ))}
        </div>
      </nav>
    </div>
  );
}
