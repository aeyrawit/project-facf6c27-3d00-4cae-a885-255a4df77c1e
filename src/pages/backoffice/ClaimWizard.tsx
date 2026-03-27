import { useState } from "react";
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  User,
  FileText,
  Upload,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Calendar,
  Building2,
  Stethoscope,
  AlertCircle,
  X,
  Plus,
} from "lucide-react";

// --- Types ---
interface MemberResult {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  dateOfBirth: string;
  relationship: string;
  companyName: string;
  planName: string;
  status: string;
  wallets: { type: string; label: string; available: number; total: number }[];
}

interface ExpenseItem {
  id: string;
  category: string;
  description: string;
  amount: number;
}

interface AttachedFile {
  id: string;
  name: string;
  size: number;
  type: string;
}

// --- Mock Data ---
const mockMemberDB: MemberResult[] = [
  {
    id: "M001",
    employeeId: "EMP-001",
    firstName: "สมศักดิ์",
    lastName: "วงศ์สกุล",
    nationalId: "1100100123456",
    dateOfBirth: "1985-03-15",
    relationship: "ตัวเอง",
    companyName: "บริษัท ABC จำกัด",
    planName: "แผน Platinum",
    status: "ACTIVE",
    wallets: [
      { type: "OPD", label: "ผู้ป่วยนอก", available: 21500, total: 30000 },
      { type: "IPD", label: "ผู้ป่วยใน", available: 365000, total: 500000 },
      { type: "DENTAL", label: "ทันตกรรม", available: 7000, total: 10000 },
    ],
  },
  {
    id: "M002",
    employeeId: "EMP-002",
    firstName: "มานะ",
    lastName: "ตั้งใจ",
    nationalId: "1100200234567",
    dateOfBirth: "1990-07-22",
    relationship: "ตัวเอง",
    companyName: "บริษัท ABC จำกัด",
    planName: "แผน Gold",
    status: "ACTIVE",
    wallets: [
      { type: "OPD", label: "ผู้ป่วยนอก", available: 8000, total: 20000 },
      { type: "IPD", label: "ผู้ป่วยใน", available: 300000, total: 300000 },
    ],
  },
  {
    id: "M003",
    employeeId: "EMP-003",
    firstName: "สุดา",
    lastName: "รักดี",
    nationalId: "1100300345678",
    dateOfBirth: "1988-11-05",
    relationship: "ตัวเอง",
    companyName: "บริษัท XYZ จำกัด",
    planName: "แผน Silver",
    status: "ACTIVE",
    wallets: [
      { type: "OPD", label: "ผู้ป่วยนอก", available: 0, total: 15000 },
      { type: "IPD", label: "ผู้ป่วยใน", available: 80000, total: 200000 },
    ],
  },
];

const icdOptions = [
  { code: "J06.9", name: "การติดเชื้อทางเดินหายใจส่วนบน" },
  { code: "K29.7", name: "กระเพาะอาหารอักเสบ" },
  { code: "M54.5", name: "ปวดหลังส่วนล่าง" },
  { code: "J18.9", name: "ปอดอักเสบ" },
  { code: "K35", name: "ไส้ติ่งอักเสบ" },
  { code: "S52", name: "กระดูกแขนหัก" },
  { code: "I10", name: "ความดันโลหิตสูง" },
  { code: "E11", name: "เบาหวานชนิดที่ 2" },
];

const hospitalOptions = [
  "รพ.กรุงเทพ",
  "รพ.บำรุงราษฎร์",
  "รพ.รามาธิบดี",
  "รพ.จุฬาลงกรณ์",
  "รพ.ศิริราช",
  "คลินิก ABC",
];

const expenseCategories = [
  { value: "doctor", label: "ค่าแพทย์" },
  { value: "medicine", label: "ค่ายา" },
  { value: "lab", label: "ค่า Lab/ตรวจ" },
  { value: "room", label: "ค่าห้อง/ค่าอาหาร" },
  { value: "surgery", label: "ค่าผ่าตัด" },
  { value: "equipment", label: "ค่าอุปกรณ์" },
  { value: "other", label: "อื่นๆ" },
];

const STEPS = [
  { id: 1, label: "ค้นหาสมาชิก", icon: Search },
  { id: 2, label: "ประเภทเคลม", icon: Stethoscope },
  { id: 3, label: "รายละเอียด", icon: FileText },
  { id: 4, label: "แนบเอกสาร", icon: Upload },
  { id: 5, label: "ตรวจสอบ", icon: CheckCircle },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0 }).format(amount);

export default function ClaimWizard() {
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Member search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<MemberResult[]>([]);
  const [selectedMember, setSelectedMember] = useState<MemberResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Step 2: Claim type
  const [claimType, setClaimType] = useState<"OPD" | "IPD" | "REIMBURSEMENT" | "">("");

  // Step 3: Details
  const [hospital, setHospital] = useState("");
  const [treatmentDate, setTreatmentDate] = useState("");
  const [dischargeDate, setDischargeDate] = useState("");
  const [icdCode, setIcdCode] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [notes, setNotes] = useState("");
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: "1", category: "doctor", description: "", amount: 0 },
  ]);

  // Step 4: Documents
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

  // Handlers
  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    const q = searchQuery.toLowerCase();
    setSearchResults(
      mockMemberDB.filter(
        (m) =>
          m.nationalId.includes(q) ||
          m.employeeId.toLowerCase().includes(q) ||
          `${m.firstName} ${m.lastName}`.toLowerCase().includes(q)
      )
    );
  };

  const addExpense = () => {
    setExpenses([...expenses, { id: Date.now().toString(), category: "doctor", description: "", amount: 0 }]);
  };

  const removeExpense = (id: string) => {
    if (expenses.length <= 1) return;
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const updateExpense = (id: string, field: keyof ExpenseItem, value: string | number) => {
    setExpenses(expenses.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const totalExpense = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

  const handleFileAttach = () => {
    // Simulate file attach
    const mockFile: AttachedFile = {
      id: Date.now().toString(),
      name: `เอกสาร_${attachedFiles.length + 1}.pdf`,
      size: Math.floor(Math.random() * 2000 + 500),
      type: "PDF",
    };
    setAttachedFiles([...attachedFiles, mockFile]);
  };

  const removeFile = (id: string) => {
    setAttachedFiles(attachedFiles.filter((f) => f.id !== id));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return !!selectedMember;
      case 2: return !!claimType;
      case 3: return !!hospital && !!treatmentDate && !!icdCode && totalExpense > 0;
      case 4: return true;
      case 5: return true;
      default: return false;
    }
  };

  const getSelectedWallet = () => {
    if (!selectedMember || !claimType) return null;
    const type = claimType === "REIMBURSEMENT" ? "OPD" : claimType;
    return selectedMember.wallets.find((w) => w.type === type);
  };

  const selectedIcd = icdOptions.find((i) => i.code === icdCode);
  const wallet = getSelectedWallet();
  const isOverLimit = wallet ? totalExpense > wallet.available : false;

  const handleSubmit = () => {
    // Mock submit
    alert("สร้างเคลมสำเร็จ! เลขที่เคลม: CLM-2024-" + Math.floor(Math.random() * 9000 + 1000));
  };

  return (
    <PortalLayout portalType="backoffice">
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold">สร้างเคลมใหม่</h1>
          <p className="text-sm text-muted-foreground">กรอกข้อมูลเคลมแทนสมาชิก (Manual Claim Entry)</p>
        </div>

        {/* Stepper */}
        <Card variant="fluent">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              {STEPS.map((step, idx) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                const Icon = step.icon;
                return (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-semibold transition-colors ${
                          isCompleted
                            ? "bg-success text-success-foreground"
                            : isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {isCompleted ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                      </div>
                      <span
                        className={`text-xs font-medium hidden sm:inline ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {idx < STEPS.length - 1 && (
                      <div className={`flex-1 h-px mx-3 ${isCompleted ? "bg-success" : "bg-border"}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {/* Step 1: Search Member */}
          {currentStep === 1 && (
            <div className="space-y-4">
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

              {hasSearched && searchResults.length === 0 && (
                <Card variant="fluent">
                  <CardContent className="p-8 text-center text-muted-foreground">
                    <User className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">ไม่พบสมาชิกที่ตรงกับคำค้นหา</p>
                  </CardContent>
                </Card>
              )}

              {searchResults.length > 0 && (
                <div className="space-y-2">
                  {searchResults.map((member) => (
                    <Card
                      key={member.id}
                      variant="fluent"
                      className={`cursor-pointer transition-colors hover:border-primary/50 ${
                        selectedMember?.id === member.id ? "border-primary ring-1 ring-primary/30" : ""
                      }`}
                      onClick={() => setSelectedMember(member)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                              <User className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">
                                  {member.firstName} {member.lastName}
                                </span>
                                <Badge variant="success" className="text-[10px]">
                                  {member.status === "ACTIVE" ? "ใช้งาน" : "หมดอายุ"}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                <span className="flex items-center gap-1">
                                  <CreditCard className="w-3 h-3" />
                                  {member.nationalId}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Building2 className="w-3 h-3" />
                                  {member.companyName}
                                </span>
                                <span>{member.planName}</span>
                              </div>
                            </div>
                          </div>
                          {selectedMember?.id === member.id && (
                            <CheckCircle className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Selected member wallets preview */}
              {selectedMember && (
                <Card variant="fluent">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-primary" />
                      วงเงินคงเหลือ
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedMember.wallets.map((w) => {
                        const pct = ((w.total - w.available) / w.total) * 100;
                        return (
                          <div key={w.type} className="p-3 rounded-md border border-border/50 bg-muted/30">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-medium text-muted-foreground">{w.label}</span>
                              <span className="text-sm font-semibold text-primary">{formatCurrency(w.available)}</span>
                            </div>
                            <Progress value={pct} className="h-1.5" />
                            <p className="text-[10px] text-muted-foreground mt-1 text-right">
                              จาก {formatCurrency(w.total)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Step 2: Claim Type */}
          {currentStep === 2 && selectedMember && (
            <div className="space-y-4">
              <Card variant="fluent">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">เลือกประเภทเคลม</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        value: "OPD" as const,
                        title: "OPD ผู้ป่วยนอก",
                        desc: "ค่ารักษาพยาบาลผู้ป่วยนอก",
                        icon: Stethoscope,
                        walletType: "OPD",
                      },
                      {
                        value: "IPD" as const,
                        title: "IPD ผู้ป่วยใน",
                        desc: "ค่ารักษาพยาบาลผู้ป่วยใน (Admit)",
                        icon: Building2,
                        walletType: "IPD",
                      },
                      {
                        value: "REIMBURSEMENT" as const,
                        title: "เบิกค่ารักษา",
                        desc: "เบิกคืนค่ารักษาจากใบเสร็จ",
                        icon: FileText,
                        walletType: "OPD",
                      },
                    ].map((opt) => {
                      const w = selectedMember.wallets.find((wl) => wl.type === opt.walletType);
                      const isSelected = claimType === opt.value;
                      const noBalance = w ? w.available <= 0 : true;
                      return (
                        <Card
                          key={opt.value}
                          variant="fluent"
                          className={`cursor-pointer transition-all ${
                            isSelected
                              ? "border-primary ring-1 ring-primary/30"
                              : noBalance
                              ? "opacity-50"
                              : "hover:border-primary/30"
                          }`}
                          onClick={() => !noBalance && setClaimType(opt.value)}
                        >
                          <CardContent className="p-4 text-center">
                            <div className="w-12 h-12 mx-auto rounded-md bg-primary/10 flex items-center justify-center mb-3">
                              <opt.icon className="w-6 h-6 text-primary" />
                            </div>
                            <p className="font-semibold text-sm mb-1">{opt.title}</p>
                            <p className="text-xs text-muted-foreground mb-3">{opt.desc}</p>
                            {w && (
                              <Badge variant={noBalance ? "destructive" : "success"} className="text-xs">
                                คงเหลือ {formatCurrency(w.available)}
                              </Badge>
                            )}
                            {!w && (
                              <Badge variant="secondary" className="text-xs">ไม่มีสิทธิ์</Badge>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 3: Details */}
          {currentStep === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 space-y-4">
                {/* Treatment Info */}
                <Card variant="fluent">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">ข้อมูลการรักษา</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">สถานพยาบาล *</Label>
                        <Select value={hospital} onValueChange={setHospital}>
                          <SelectTrigger><SelectValue placeholder="เลือกสถานพยาบาล" /></SelectTrigger>
                          <SelectContent>
                            {hospitalOptions.map((h) => (
                              <SelectItem key={h} value={h}>{h}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">แพทย์ผู้รักษา</Label>
                        <Input value={doctorName} onChange={(e) => setDoctorName(e.target.value)} placeholder="ชื่อแพทย์" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">วันที่รักษา *</Label>
                        <Input type="date" value={treatmentDate} onChange={(e) => setTreatmentDate(e.target.value)} />
                      </div>
                      {claimType === "IPD" && (
                        <div className="space-y-1.5">
                          <Label className="text-xs font-medium">วันที่จำหน่าย</Label>
                          <Input type="date" value={dischargeDate} onChange={(e) => setDischargeDate(e.target.value)} />
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">รหัส ICD-10 *</Label>
                        <Select value={icdCode} onValueChange={(v) => {
                          setIcdCode(v);
                          const found = icdOptions.find((i) => i.code === v);
                          if (found) setDiagnosis(found.name);
                        }}>
                          <SelectTrigger><SelectValue placeholder="เลือกรหัสโรค" /></SelectTrigger>
                          <SelectContent>
                            {icdOptions.map((i) => (
                              <SelectItem key={i.code} value={i.code}>
                                {i.code} — {i.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium">การวินิจฉัย</Label>
                        <Input value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="คำอธิบายเพิ่มเติม" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-medium">หมายเหตุ</Label>
                      <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="รายละเอียดเพิ่มเติม..." rows={2} />
                    </div>
                  </CardContent>
                </Card>

                {/* Expenses */}
                <Card variant="fluent">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">รายการค่าใช้จ่าย</CardTitle>
                      <Button variant="fluent-outline" size="compact" onClick={addExpense} className="gap-1">
                        <Plus className="w-3 h-3" />
                        เพิ่มรายการ
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {expenses.map((exp, idx) => (
                      <div key={exp.id} className="flex items-end gap-2">
                        <div className="w-8 text-xs text-muted-foreground pt-6 text-center">{idx + 1}.</div>
                        <div className="flex-1 space-y-1">
                          <Label className="text-[10px] text-muted-foreground">หมวดหมู่</Label>
                          <Select value={exp.category} onValueChange={(v) => updateExpense(exp.id, "category", v)}>
                            <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {expenseCategories.map((c) => (
                                <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex-1 space-y-1">
                          <Label className="text-[10px] text-muted-foreground">รายละเอียด</Label>
                          <Input
                            className="h-9"
                            value={exp.description}
                            onChange={(e) => updateExpense(exp.id, "description", e.target.value)}
                            placeholder="รายละเอียด"
                          />
                        </div>
                        <div className="w-36 space-y-1">
                          <Label className="text-[10px] text-muted-foreground">จำนวนเงิน (฿)</Label>
                          <Input
                            className="h-9 text-right"
                            type="number"
                            value={exp.amount || ""}
                            onChange={(e) => updateExpense(exp.id, "amount", Number(e.target.value))}
                            placeholder="0"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => removeExpense(exp.id)}
                          disabled={expenses.length <= 1}
                          className="text-muted-foreground hover:text-destructive mb-0.5"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}

                    <div className="flex justify-end pt-3 border-t border-border">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">ยอดรวมค่าใช้จ่าย</p>
                        <p className={`text-lg font-bold ${isOverLimit ? "text-destructive" : "text-primary"}`}>
                          {formatCurrency(totalExpense)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar: wallet info */}
              <div className="space-y-4">
                {/* Member card */}
                <Card variant="fluent">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{selectedMember?.firstName} {selectedMember?.lastName}</p>
                        <p className="text-xs text-muted-foreground">{selectedMember?.planName}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {claimType === "OPD" ? "OPD ผู้ป่วยนอก" : claimType === "IPD" ? "IPD ผู้ป่วยใน" : "เบิกค่ารักษา"}
                    </Badge>
                  </CardContent>
                </Card>

                {/* Wallet check */}
                {wallet && (
                  <Card variant="fluent" className={isOverLimit ? "border-destructive" : ""}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">ตรวจสอบวงเงิน</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">วงเงินคงเหลือ</span>
                        <span className="font-semibold text-primary">{formatCurrency(wallet.available)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">ยอดเคลมนี้</span>
                        <span className={`font-semibold ${isOverLimit ? "text-destructive" : ""}`}>
                          {formatCurrency(totalExpense)}
                        </span>
                      </div>
                      <div className="border-t border-border pt-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">คงเหลือหลังเคลม</span>
                          <span className={`font-bold ${isOverLimit ? "text-destructive" : "text-success"}`}>
                            {formatCurrency(Math.max(wallet.available - totalExpense, 0))}
                          </span>
                        </div>
                      </div>
                      {isOverLimit && (
                        <div className="flex items-start gap-2 p-2 rounded-md bg-destructive/10 text-destructive text-xs">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>ยอดเคลมเกินวงเงินคงเหลือ ส่วนเกิน {formatCurrency(totalExpense - wallet.available)} จะเป็นภาระผู้ป่วย</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Documents */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <Card variant="fluent">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">แนบเอกสารประกอบ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Upload area */}
                  <div
                    className="border-2 border-dashed border-border rounded-md p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
                    onClick={handleFileAttach}
                  >
                    <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground/50" />
                    <p className="text-sm font-medium">คลิกเพื่อแนบเอกสาร</p>
                    <p className="text-xs text-muted-foreground mt-1">รองรับ PDF, JPG, PNG (สูงสุด 10MB ต่อไฟล์)</p>
                  </div>

                  {/* File list */}
                  {attachedFiles.length > 0 && (
                    <div className="space-y-2">
                      {attachedFiles.map((file) => (
                        <div key={file.id} className="flex items-center justify-between p-3 rounded-md border border-border/50 bg-muted/30">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                              <FileText className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">{file.name}</p>
                              <p className="text-xs text-muted-foreground">{file.size} KB • {file.type}</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon-sm" onClick={() => removeFile(file.id)} className="text-muted-foreground hover:text-destructive">
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground">
                    เอกสารที่แนะนำ: ใบเสร็จรับเงิน, ใบรับรองแพทย์, ผลตรวจ Lab
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 5: Review */}
          {currentStep === 5 && selectedMember && (
            <div className="space-y-4">
              <Card variant="fluent">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    ตรวจสอบข้อมูลก่อนส่ง
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Member */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">ข้อมูลผู้ป่วย</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">ชื่อ-สกุล</span>
                          <span className="font-medium">{selectedMember.firstName} {selectedMember.lastName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">เลขบัตร ปชช.</span>
                          <span className="font-mono text-xs">{selectedMember.nationalId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">แผนประกัน</span>
                          <span>{selectedMember.planName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">ข้อมูลการรักษา</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">ประเภท</span>
                          <Badge variant="outline">
                            {claimType === "OPD" ? "OPD" : claimType === "IPD" ? "IPD" : "Reimbursement"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">สถานพยาบาล</span>
                          <span>{hospital}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">วันที่รักษา</span>
                          <span>{treatmentDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">ICD-10</span>
                          <span>{icdCode} {selectedIcd ? `— ${selectedIcd.name}` : ""}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expenses summary */}
                  <div className="border-t border-border pt-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">รายการค่าใช้จ่าย</h4>
                    <div className="space-y-1.5">
                      {expenses.filter((e) => e.amount > 0).map((exp) => {
                        const cat = expenseCategories.find((c) => c.value === exp.category);
                        return (
                          <div key={exp.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {cat?.label}{exp.description ? ` — ${exp.description}` : ""}
                            </span>
                            <span className="font-medium">{formatCurrency(exp.amount)}</span>
                          </div>
                        );
                      })}
                      <div className="flex justify-between text-sm font-bold pt-2 border-t border-border">
                        <span>รวมทั้งสิ้น</span>
                        <span className="text-primary">{formatCurrency(totalExpense)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Documents summary */}
                  <div className="border-t border-border pt-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">เอกสารแนบ</h4>
                    <p className="text-sm">
                      {attachedFiles.length > 0
                        ? `${attachedFiles.length} ไฟล์ — ${attachedFiles.map((f) => f.name).join(", ")}`
                        : "ไม่มีเอกสารแนบ"}
                    </p>
                  </div>

                  {/* Wallet check */}
                  {wallet && (
                    <div className={`border-t border-border pt-4`}>
                      <div className={`flex items-center gap-3 p-3 rounded-md ${isOverLimit ? "bg-destructive/10" : "bg-success/10"}`}>
                        {isOverLimit ? (
                          <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
                        ) : (
                          <CheckCircle className="w-5 h-5 text-success shrink-0" />
                        )}
                        <div className="text-sm">
                          {isOverLimit ? (
                            <span className="text-destructive">
                              ยอดเคลมเกินวงเงิน {formatCurrency(totalExpense - wallet.available)} — จะอนุมัติเฉพาะส่วนที่ครอบคลุม
                            </span>
                          ) : (
                            <span className="text-success">
                              วงเงินเพียงพอ — คงเหลือหลังเคลม {formatCurrency(wallet.available - totalExpense)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <Card variant="fluent">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <Button
                variant="fluent-outline"
                onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                disabled={currentStep === 1}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                ย้อนกลับ
              </Button>

              <span className="text-xs text-muted-foreground">
                ขั้นตอนที่ {currentStep} จาก {STEPS.length}
              </span>

              {currentStep < STEPS.length ? (
                <Button
                  variant="fluent"
                  onClick={() => setCurrentStep((s) => Math.min(STEPS.length, s + 1))}
                  disabled={!canProceed()}
                  className="gap-2"
                >
                  ถัดไป
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button variant="success" onClick={handleSubmit} className="gap-2">
                  <CheckCircle className="w-4 h-4" />
                  ส่งเคลม
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </PortalLayout>
  );
}
