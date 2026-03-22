import { useState } from "react";
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Search, Users, User, Phone, Mail, Calendar, CreditCard, Heart, Shield } from "lucide-react";
import { Member, Wallet } from "@/types";

interface MemberWithDetail extends Member {
  phone?: string;
  email?: string;
  companyName?: string;
  planName?: string;
  wallets?: Wallet[];
}

const mockMembers: MemberWithDetail[] = [
  {
    id: "M001",
    employeeId: "EMP-001",
    firstName: "สมศักดิ์",
    lastName: "วงศ์สกุล",
    nationalId: "1100100123456",
    dateOfBirth: "1985-03-15",
    relationship: "SELF",
    familyGroupId: "FG-001",
    status: "ACTIVE",
    effectiveDate: "2024-01-01",
    phone: "081-234-5678",
    email: "somsak@company.com",
    companyName: "บริษัท ABC จำกัด",
    planName: "แผน Platinum",
    wallets: [
      { id: "W1", walletType: "INDIVIDUAL", benefitType: "OPD", totalLimit: 30000, usedAmount: 8500, reservedAmount: 0, availableBalance: 21500, memberIds: ["M001"], policyYear: "2024" },
      { id: "W2", walletType: "SHARED", benefitType: "IPD", totalLimit: 500000, usedAmount: 85000, reservedAmount: 50000, availableBalance: 365000, memberIds: ["M001", "M004"], policyYear: "2024" },
      { id: "W3", walletType: "INDIVIDUAL", benefitType: "DENTAL", totalLimit: 10000, usedAmount: 3000, reservedAmount: 0, availableBalance: 7000, memberIds: ["M001"], policyYear: "2024" },
    ],
  },
  {
    id: "M002",
    employeeId: "EMP-002",
    firstName: "มานะ",
    lastName: "ตั้งใจ",
    nationalId: "1100200234567",
    dateOfBirth: "1990-07-22",
    relationship: "SELF",
    familyGroupId: "FG-002",
    status: "ACTIVE",
    effectiveDate: "2024-01-01",
    phone: "089-876-5432",
    email: "mana@company.com",
    companyName: "บริษัท ABC จำกัด",
    planName: "แผน Gold",
    wallets: [
      { id: "W4", walletType: "INDIVIDUAL", benefitType: "OPD", totalLimit: 20000, usedAmount: 12000, reservedAmount: 0, availableBalance: 8000, memberIds: ["M002"], policyYear: "2024" },
      { id: "W5", walletType: "INDIVIDUAL", benefitType: "IPD", totalLimit: 300000, usedAmount: 0, reservedAmount: 0, availableBalance: 300000, memberIds: ["M002"], policyYear: "2024" },
    ],
  },
  {
    id: "M003",
    employeeId: "EMP-003",
    firstName: "สุดา",
    lastName: "รักดี",
    nationalId: "1100300345678",
    dateOfBirth: "1988-11-05",
    relationship: "SELF",
    familyGroupId: "FG-003",
    status: "ACTIVE",
    effectiveDate: "2024-01-01",
    phone: "062-111-2222",
    email: "suda@xyz.com",
    companyName: "บริษัท XYZ จำกัด",
    planName: "แผน Silver",
    wallets: [
      { id: "W6", walletType: "INDIVIDUAL", benefitType: "OPD", totalLimit: 15000, usedAmount: 15000, reservedAmount: 0, availableBalance: 0, memberIds: ["M003"], policyYear: "2024" },
      { id: "W7", walletType: "INDIVIDUAL", benefitType: "IPD", totalLimit: 200000, usedAmount: 120000, reservedAmount: 0, availableBalance: 80000, memberIds: ["M003"], policyYear: "2024" },
    ],
  },
  {
    id: "M004",
    employeeId: "EMP-001-S",
    firstName: "วิภา",
    lastName: "วงศ์สกุล",
    nationalId: "1100400456789",
    dateOfBirth: "1987-09-10",
    relationship: "SPOUSE",
    familyGroupId: "FG-001",
    status: "ACTIVE",
    effectiveDate: "2024-01-01",
    phone: "081-234-5679",
    email: "wipa@email.com",
    companyName: "บริษัท ABC จำกัด",
    planName: "แผน Platinum (ครอบครัว)",
    wallets: [
      { id: "W8", walletType: "INDIVIDUAL", benefitType: "OPD", totalLimit: 20000, usedAmount: 5000, reservedAmount: 0, availableBalance: 15000, memberIds: ["M004"], policyYear: "2024" },
      { id: "W2", walletType: "SHARED", benefitType: "IPD", totalLimit: 500000, usedAmount: 85000, reservedAmount: 50000, availableBalance: 365000, memberIds: ["M001", "M004"], policyYear: "2024" },
    ],
  },
  {
    id: "M005",
    employeeId: "EMP-005",
    firstName: "ประวิทย์",
    lastName: "สุขสันต์",
    nationalId: "1100500567890",
    dateOfBirth: "1975-01-20",
    relationship: "SELF",
    familyGroupId: "FG-005",
    status: "INACTIVE",
    effectiveDate: "2023-01-01",
    terminationDate: "2024-06-30",
    phone: "095-555-6666",
    email: "prawit@old.com",
    companyName: "บริษัท ABC จำกัด",
    planName: "แผน Gold (หมดอายุ)",
  },
];

const relationshipLabels: Record<string, string> = {
  SELF: "ตัวเอง",
  SPOUSE: "คู่สมรส",
  CHILD: "บุตร",
  PARENT: "บิดา/มารดา",
};

const statusConfig: Record<string, { label: string; variant: "success" | "secondary" | "destructive" }> = {
  ACTIVE: { label: "ใช้งาน", variant: "success" },
  INACTIVE: { label: "หมดอายุ", variant: "secondary" },
  TERMINATED: { label: "ยกเลิก", variant: "destructive" },
};

const benefitTypeLabels: Record<string, string> = {
  OPD: "ผู้ป่วยนอก",
  IPD: "ผู้ป่วยใน",
  DENTAL: "ทันตกรรม",
  ALL: "ทั้งหมด",
};

export default function MemberSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<MemberWithDetail[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedMember, setSelectedMember] = useState<MemberWithDetail | null>(null);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    const q = searchQuery.toLowerCase().trim();
    const filtered = mockMembers.filter(
      (m) =>
        m.nationalId.includes(q) ||
        m.employeeId.toLowerCase().includes(q) ||
        `${m.firstName} ${m.lastName}`.toLowerCase().includes(q) ||
        m.firstName.toLowerCase().includes(q) ||
        m.lastName.toLowerCase().includes(q)
    );
    setResults(filtered);
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0 }).format(amount);

  return (
    <PortalLayout portalType="backoffice">
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold">ค้นหาสมาชิก</h1>
          <p className="text-sm text-muted-foreground">ค้นหาจากเลขบัตรประชาชน, รหัสพนักงาน หรือชื่อสมาชิก</p>
        </div>

        {/* Search Bar */}
        <Card variant="fluent">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="พิมพ์เลขบัตรประชาชน, รหัสพนักงาน หรือชื่อ..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Button variant="fluent" onClick={handleSearch} className="gap-2">
                <Search className="w-4 h-4" />
                ค้นหา
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {hasSearched && (
          <Card variant="fluent">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  ผลการค้นหา
                </CardTitle>
                <Badge variant="secondary">{results.length} รายการ</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {results.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <Users className="w-10 h-10 mb-3 opacity-30" />
                  <p className="text-sm">ไม่พบสมาชิกที่ตรงกับคำค้นหา</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>รหัสสมาชิก</TableHead>
                      <TableHead>ชื่อ-นามสกุล</TableHead>
                      <TableHead>เลขบัตรประชาชน</TableHead>
                      <TableHead>ความสัมพันธ์</TableHead>
                      <TableHead>บริษัท</TableHead>
                      <TableHead>แผน</TableHead>
                      <TableHead>สถานะ</TableHead>
                      <TableHead className="text-right">จัดการ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((member) => {
                      const sc = statusConfig[member.status];
                      return (
                        <TableRow key={member.id} className="cursor-pointer" onClick={() => setSelectedMember(member)}>
                          <TableCell className="font-medium">{member.employeeId}</TableCell>
                          <TableCell>{member.firstName} {member.lastName}</TableCell>
                          <TableCell className="font-mono text-xs">{member.nationalId}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">{relationshipLabels[member.relationship]}</Badge>
                          </TableCell>
                          <TableCell className="text-xs">{member.companyName}</TableCell>
                          <TableCell className="text-xs">{member.planName}</TableCell>
                          <TableCell>
                            <Badge variant={sc.variant} className="text-xs">{sc.label}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="fluent-outline" size="compact" onClick={(e) => { e.stopPropagation(); setSelectedMember(member); }}>
                              ดูรายละเอียด
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        )}

        {/* Member Detail Modal */}
        <Dialog open={!!selectedMember} onOpenChange={(open) => !open && setSelectedMember(null)}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            {selectedMember && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    รายละเอียดสมาชิก
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-5 mt-2">
                  {/* Basic Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card variant="fluent" className="col-span-2">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <User className="w-7 h-7 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-lg">{selectedMember.firstName} {selectedMember.lastName}</h3>
                              <Badge variant={statusConfig[selectedMember.status].variant}>
                                {statusConfig[selectedMember.status].label}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <CreditCard className="w-3.5 h-3.5" />
                                <span>บัตร ปชช: {selectedMember.nationalId}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>วันเกิด: {selectedMember.dateOfBirth}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5" />
                                <span>{selectedMember.phone}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5" />
                                <span>{selectedMember.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Heart className="w-3.5 h-3.5" />
                                <span>ความสัมพันธ์: {relationshipLabels[selectedMember.relationship]}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Shield className="w-3.5 h-3.5" />
                                <span>แผน: {selectedMember.planName}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Wallets */}
                  {selectedMember.wallets && selectedMember.wallets.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-primary" />
                        วงเงินสวัสดิการ
                      </h4>
                      <div className="space-y-3">
                        {selectedMember.wallets.map((wallet) => {
                          const usagePercent = ((wallet.usedAmount + wallet.reservedAmount) / wallet.totalLimit) * 100;
                          return (
                            <Card variant="fluent" key={wallet.id}>
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-sm">{benefitTypeLabels[wallet.benefitType]}</span>
                                    {wallet.walletType === "SHARED" && (
                                      <Badge variant="info" className="text-[10px]">Shared Limit</Badge>
                                    )}
                                  </div>
                                  <span className="text-sm font-semibold text-primary">
                                    {formatCurrency(wallet.availableBalance)}
                                  </span>
                                </div>
                                <Progress value={usagePercent} className="h-2 mb-2" />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                  <span>ใช้แล้ว {formatCurrency(wallet.usedAmount)}{wallet.reservedAmount > 0 ? ` (จอง ${formatCurrency(wallet.reservedAmount)})` : ""}</span>
                                  <span>วงเงินรวม {formatCurrency(wallet.totalLimit)}</span>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* No wallets */}
                  {(!selectedMember.wallets || selectedMember.wallets.length === 0) && (
                    <div className="text-center py-6 text-muted-foreground text-sm">
                      ไม่มีข้อมูลวงเงินสวัสดิการ
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </PortalLayout>
  );
}
