import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  User,
  CreditCard,
  Stethoscope,
  Pill,
  FlaskConical,
  ScanLine,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calculator,
  Shield,
  Send,
} from "lucide-react";
import { toast } from "sonner";

// --- Mock Data ---
interface MemberOPD {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  planName: string;
  status: "ACTIVE" | "INACTIVE";
  opdLimit: number;
  opdUsed: number;
  opdPerVisit: number;
  maxVisitsPerYear: number;
  usedVisits: number;
  lastVisitDate?: string;
  lastVisitHospital?: string;
}

const mockMemberDB: MemberOPD[] = [
  {
    id: "M001", employeeId: "EMP-001", firstName: "สมชาย", lastName: "ใจดี",
    nationalId: "1234567890123", planName: "แผน Platinum", status: "ACTIVE",
    opdLimit: 30000, opdUsed: 8500, opdPerVisit: 3000, maxVisitsPerYear: 30, usedVisits: 5,
    lastVisitDate: "2024-01-10", lastVisitHospital: "รพ.กรุงเทพ",
  },
  {
    id: "M002", employeeId: "EMP-002", firstName: "สมหญิง", lastName: "ใจดี",
    nationalId: "1234567890124", planName: "แผน Platinum", status: "ACTIVE",
    opdLimit: 20000, opdUsed: 18500, opdPerVisit: 2000, maxVisitsPerYear: 20, usedVisits: 18,
    lastVisitDate: "2024-01-14", lastVisitHospital: "รพ.รามา",
  },
  {
    id: "M003", employeeId: "EMP-003", firstName: "น้องน้อย", lastName: "ใจดี",
    nationalId: "1234567890125", planName: "แผน Platinum", status: "ACTIVE",
    opdLimit: 15000, opdUsed: 15000, opdPerVisit: 1500, maxVisitsPerYear: 20, usedVisits: 20,
  },
];

interface ExpenseItem {
  id: string;
  category: string;
  description: string;
  amount: number;
}

const categoryOptions = [
  { value: "DOCTOR", label: "ค่าแพทย์", icon: Stethoscope },
  { value: "MEDICINE", label: "ค่ายา", icon: Pill },
  { value: "LAB", label: "ค่า Lab", icon: FlaskConical },
  { value: "XRAY", label: "ค่า X-ray", icon: ScanLine },
  { value: "OTHER", label: "อื่นๆ", icon: Plus },
];

const icdOptions = [
  { code: "J06.9", desc: "ติดเชื้อทางเดินหายใจส่วนบน" },
  { code: "K29.7", desc: "กระเพาะอาหารอักเสบ" },
  { code: "M54.5", desc: "ปวดหลังส่วนล่าง" },
  { code: "J00", desc: "หวัด" },
  { code: "R51", desc: "ปวดศีรษะ" },
  { code: "K30", desc: "อาหารไม่ย่อย" },
  { code: "N39.0", desc: "ติดเชื้อทางเดินปัสสาวะ" },
  { code: "L30.9", desc: "ผื่นผิวหนัง" },
];

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0 }).format(n);

export default function OPDTransaction() {
  const [searchParams] = useSearchParams();
  // Search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMember, setSelectedMember] = useState<MemberOPD | null>(null);

  // Auto-search from query param
  useEffect(() => {
    const nid = searchParams.get("nationalId");
    if (nid) {
      setSearchQuery(nid);
      const found = mockMemberDB.find((m) => m.nationalId === nid);
      if (found) setSelectedMember(found);
    }
  }, [searchParams]);

  // Form
  const [icdCode, setIcdCode] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: "1", category: "DOCTOR", description: "", amount: 0 },
  ]);

  // Confirm dialog
  const [showConfirm, setShowConfirm] = useState(false);

  // Search handler
  const handleSearch = () => {
    const q = searchQuery.trim();
    if (!q) return;
    const found = mockMemberDB.find(
      (m) => m.nationalId.includes(q) || m.employeeId.toLowerCase().includes(q.toLowerCase()) ||
        `${m.firstName} ${m.lastName}`.includes(q)
    );
    if (found) {
      setSelectedMember(found);
      // reset form
      setIcdCode("");
      setSymptoms("");
      setExpenses([{ id: "1", category: "DOCTOR", description: "", amount: 0 }]);
    } else {
      toast.error("ไม่พบสมาชิก กรุณาตรวจสอบข้อมูลอีกครั้ง");
      setSelectedMember(null);
    }
  };

  // Expense management
  const addExpenseRow = () => {
    setExpenses((prev) => [...prev, { id: crypto.randomUUID(), category: "MEDICINE", description: "", amount: 0 }]);
  };

  const removeExpenseRow = (id: string) => {
    if (expenses.length <= 1) return;
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const updateExpense = (id: string, field: keyof ExpenseItem, value: string | number) => {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  // Calculations
  const totalAmount = useMemo(() => expenses.reduce((sum, e) => sum + (e.amount || 0), 0), [expenses]);

  const eligibility = useMemo(() => {
    if (!selectedMember) return null;
    const remainingBalance = selectedMember.opdLimit - selectedMember.opdUsed;
    const remainingVisits = selectedMember.maxVisitsPerYear - selectedMember.usedVisits;
    const perVisitCap = selectedMember.opdPerVisit;

    // Check daily rule - same day same hospital
    const isToday = selectedMember.lastVisitDate === new Date().toISOString().split("T")[0];
    const sameHospitalToday = isToday && selectedMember.lastVisitHospital === "รพ.กรุงเทพ";

    const issues: string[] = [];
    let coveredAmount = totalAmount;

    if (selectedMember.status !== "ACTIVE") {
      issues.push("สมาชิกไม่อยู่ในสถานะใช้งาน");
      coveredAmount = 0;
    }
    if (remainingVisits <= 0 && !sameHospitalToday) {
      issues.push(`ใช้สิทธิ์ครบ ${selectedMember.maxVisitsPerYear} ครั้ง/ปี แล้ว`);
      coveredAmount = 0;
    }
    if (remainingBalance <= 0) {
      issues.push("วงเงิน OPD หมดแล้ว");
      coveredAmount = 0;
    }
    if (coveredAmount > 0) {
      // Per visit cap
      if (coveredAmount > perVisitCap) {
        issues.push(`เกินวงเงินต่อครั้ง (${formatCurrency(perVisitCap)}) — ส่วนเกิน ${formatCurrency(coveredAmount - perVisitCap)}`);
        coveredAmount = perVisitCap;
      }
      // Remaining balance cap
      if (coveredAmount > remainingBalance) {
        issues.push(`เกินวงเงินคงเหลือ (${formatCurrency(remainingBalance)}) — ส่วนเกิน ${formatCurrency(coveredAmount - remainingBalance)}`);
        coveredAmount = remainingBalance;
      }
    }

    const excessAmount = totalAmount - coveredAmount;
    const status: "OK" | "WARNING" | "EXCEEDED" =
      issues.length === 0 ? "OK" : coveredAmount > 0 ? "WARNING" : "EXCEEDED";

    return {
      remainingBalance,
      remainingVisits,
      perVisitCap,
      coveredAmount,
      excessAmount,
      issues,
      status,
      sameHospitalToday,
    };
  }, [selectedMember, totalAmount]);

  const handleSubmit = () => {
    if (!selectedMember || !icdCode || totalAmount <= 0) {
      toast.error("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    toast.success("บันทึกการรักษา OPD สำเร็จ", {
      description: `เคลมหมายเลข CLM-${Date.now().toString().slice(-6)} สำหรับ ${selectedMember?.firstName} ${selectedMember?.lastName}`,
    });
    // Reset
    setSelectedMember(null);
    setSearchQuery("");
    setIcdCode("");
    setSymptoms("");
    setExpenses([{ id: "1", category: "DOCTOR", description: "", amount: 0 }]);
  };

  const selectedIcd = icdOptions.find((i) => i.code === icdCode);

  return (
    <PortalLayout portalType="hospital">
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold">บันทึกการรักษา OPD</h1>
          <p className="text-sm text-muted-foreground">
            บันทึกค่าใช้จ่ายผู้ป่วยนอก พร้อมตรวจสอบวงเงินอัตโนมัติ
          </p>
        </div>

        {/* Step 1: Search Member */}
        <Card variant="fluent">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Search className="w-4 h-4 text-primary" />
              ขั้นตอนที่ 1: ค้นหาสมาชิก
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="เลขบัตรประชาชน หรือ รหัสพนักงาน..."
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

            {/* Member Info */}
            {selectedMember && (
              <div className="mt-4 p-4 rounded-lg bg-muted/30 border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">ชื่อ-นามสกุล</p>
                      <p className="font-semibold">{selectedMember.firstName} {selectedMember.lastName}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">รหัสพนักงาน</p>
                      <p className="font-medium">{selectedMember.employeeId}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">แผน</p>
                      <p className="font-medium">{selectedMember.planName}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">สถานะ</p>
                      <Badge variant={selectedMember.status === "ACTIVE" ? "success" : "destructive"}>
                        {selectedMember.status === "ACTIVE" ? "ใช้งาน" : "หมดอายุ"}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Wallet Summary */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3 rounded-md bg-background border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">วงเงิน OPD คงเหลือ</span>
                      <CreditCard className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="font-semibold text-primary">
                      {formatCurrency(selectedMember.opdLimit - selectedMember.opdUsed)}
                    </p>
                    <Progress
                      value={(selectedMember.opdUsed / selectedMember.opdLimit) * 100}
                      className="h-1.5 mt-1"
                    />
                    <p className="text-[10px] text-muted-foreground mt-1">
                      ใช้แล้ว {formatCurrency(selectedMember.opdUsed)} / {formatCurrency(selectedMember.opdLimit)}
                    </p>
                  </div>
                  <div className="p-3 rounded-md bg-background border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">วงเงินต่อครั้ง</span>
                      <Shield className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="font-semibold">{formatCurrency(selectedMember.opdPerVisit)}</p>
                  </div>
                  <div className="p-3 rounded-md bg-background border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">จำนวนครั้ง/ปี</span>
                      <Stethoscope className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="font-semibold">
                      {selectedMember.usedVisits} / {selectedMember.maxVisitsPerYear}
                      <span className="text-xs font-normal text-muted-foreground ml-1">ครั้ง</span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 2 & 3: Form (shown when member selected) */}
        {selectedMember && (
          <>
            {/* Step 2: Diagnosis */}
            <Card variant="fluent">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-primary" />
                  ขั้นตอนที่ 2: ข้อมูลการวินิจฉัย
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>รหัส ICD-10 *</Label>
                    <Select value={icdCode} onValueChange={setIcdCode}>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกรหัสโรค..." />
                      </SelectTrigger>
                      <SelectContent>
                        {icdOptions.map((icd) => (
                          <SelectItem key={icd.code} value={icd.code}>
                            {icd.code} — {icd.desc}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>การวินิจฉัย</Label>
                    <Input value={selectedIcd?.desc || ""} readOnly className="bg-muted/30" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>อาการ / หมายเหตุ</Label>
                  <Textarea
                    placeholder="อธิบายอาการเพิ่มเติม..."
                    rows={2}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Step 3: Expenses */}
            <Card variant="fluent">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-primary" />
                    ขั้นตอนที่ 3: รายการค่าใช้จ่าย
                  </CardTitle>
                  <Button variant="fluent-outline" size="compact" onClick={addExpenseRow} className="gap-1">
                    <Plus className="w-3.5 h-3.5" />
                    เพิ่มรายการ
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[180px]">ประเภท</TableHead>
                      <TableHead>รายละเอียด</TableHead>
                      <TableHead className="w-[160px] text-right">จำนวนเงิน (฿)</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {expenses.map((item) => {
                      const cat = categoryOptions.find((c) => c.value === item.category);
                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Select
                              value={item.category}
                              onValueChange={(v) => updateExpense(item.id, "category", v)}
                            >
                              <SelectTrigger className="h-9">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {categoryOptions.map((c) => (
                                  <SelectItem key={c.value} value={c.value}>
                                    <span className="flex items-center gap-2">
                                      <c.icon className="w-3.5 h-3.5" />
                                      {c.label}
                                    </span>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              className="h-9"
                              placeholder="รายละเอียด..."
                              value={item.description}
                              onChange={(e) => updateExpense(item.id, "description", e.target.value)}
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              className="h-9 text-right"
                              type="number"
                              min={0}
                              placeholder="0"
                              value={item.amount || ""}
                              onChange={(e) => updateExpense(item.id, "amount", parseFloat(e.target.value) || 0)}
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => removeExpenseRow(item.id)}
                              disabled={expenses.length <= 1}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                <Separator />

                {/* Total & Eligibility Check */}
                <div className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">ยอดรวมทั้งหมด</span>
                    <span className="text-lg font-bold text-primary">{formatCurrency(totalAmount)}</span>
                  </div>

                  {/* Auto Eligibility Check */}
                  {totalAmount > 0 && eligibility && (
                    <div
                      className={`p-4 rounded-lg border ${
                        eligibility.status === "OK"
                          ? "bg-success/5 border-success/20"
                          : eligibility.status === "WARNING"
                          ? "bg-warning/5 border-warning/20"
                          : "bg-destructive/5 border-destructive/20"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                          {eligibility.status === "OK" && <CheckCircle className="w-5 h-5 text-success" />}
                          {eligibility.status === "WARNING" && <AlertTriangle className="w-5 h-5 text-warning" />}
                          {eligibility.status === "EXCEEDED" && <XCircle className="w-5 h-5 text-destructive" />}
                        </div>
                        <div className="flex-1 space-y-2">
                          <p className="font-semibold text-sm">
                            {eligibility.status === "OK" && "✓ ผ่านการตรวจสอบวงเงิน"}
                            {eligibility.status === "WARNING" && "⚠ ผ่านบางส่วน — มีส่วนเกินวงเงิน"}
                            {eligibility.status === "EXCEEDED" && "✗ ไม่สามารถใช้สิทธิ์ได้"}
                          </p>

                          {eligibility.issues.length > 0 && (
                            <ul className="text-xs text-muted-foreground space-y-1">
                              {eligibility.issues.map((issue, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-warning mt-0.5">•</span>
                                  {issue}
                                </li>
                              ))}
                            </ul>
                          )}

                          <Separator className="my-2" />

                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <p className="text-xs text-muted-foreground">ยอดที่คุ้มครอง</p>
                              <p className="font-semibold text-success">{formatCurrency(eligibility.coveredAmount)}</p>
                            </div>
                            {eligibility.excessAmount > 0 && (
                              <div>
                                <p className="text-xs text-muted-foreground">ส่วนเกิน (ผู้ป่วยจ่ายเอง)</p>
                                <p className="font-semibold text-destructive">{formatCurrency(eligibility.excessAmount)}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Submit */}
            <div className="flex justify-end gap-3">
              <Button
                variant="fluent-outline"
                onClick={() => {
                  setSelectedMember(null);
                  setSearchQuery("");
                }}
              >
                ยกเลิก
              </Button>
              <Button
                variant="fluent"
                className="gap-2"
                onClick={handleSubmit}
                disabled={!icdCode || totalAmount <= 0 || eligibility?.status === "EXCEEDED"}
              >
                <Send className="w-4 h-4" />
                บันทึกและส่งเคลม
              </Button>
            </div>
          </>
        )}

        {/* Confirmation Dialog */}
        <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>ยืนยันการบันทึก OPD</DialogTitle>
            </DialogHeader>
            {selectedMember && eligibility && (
              <div className="space-y-3 text-sm">
                <div className="p-3 rounded-md bg-muted/30 border border-border space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">สมาชิก</span>
                    <span className="font-medium">{selectedMember.firstName} {selectedMember.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ICD-10</span>
                    <span className="font-medium">{icdCode} — {selectedIcd?.desc}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ยอดรวม</span>
                    <span className="font-semibold">{formatCurrency(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ยอดที่คุ้มครอง</span>
                    <span className="font-semibold text-success">{formatCurrency(eligibility.coveredAmount)}</span>
                  </div>
                  {eligibility.excessAmount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ส่วนเกิน</span>
                      <span className="font-semibold text-destructive">{formatCurrency(eligibility.excessAmount)}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="fluent-outline" onClick={() => setShowConfirm(false)}>ยกเลิก</Button>
              <Button variant="fluent" onClick={handleConfirm} className="gap-2">
                <CheckCircle className="w-4 h-4" />
                ยืนยัน
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </PortalLayout>
  );
}
