import { useState, useEffect } from "react";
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
  Shield,
  BedDouble,
  FileUp,
  Trash2,
  Plus,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calculator,
  Send,
  Upload,
  FileText,
  Image,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

// Mock ICD-10 codes
const icdCodes = [
  { code: "I10", desc: "ความดันโลหิตสูง (Essential hypertension)" },
  { code: "I21.0", desc: "กล้ามเนื้อหัวใจตายเฉียบพลัน (Acute MI - anterior wall)" },
  { code: "I25.1", desc: "โรคหัวใจขาดเลือด (Atherosclerotic heart disease)" },
  { code: "J18.9", desc: "ปอดบวม (Pneumonia, unspecified)" },
  { code: "K35.8", desc: "ไส้ติ่งอักเสบเฉียบพลัน (Acute appendicitis)" },
  { code: "K80.2", desc: "นิ่วในถุงน้ำดี (Gallstone without cholecystitis)" },
  { code: "M17.1", desc: "ข้อเข่าเสื่อม (Primary gonarthrosis)" },
  { code: "N20.0", desc: "นิ่วในไต (Calculus of kidney)" },
  { code: "O80", desc: "คลอดปกติ (Single spontaneous delivery)" },
  { code: "S72.0", desc: "กระดูกต้นขาหัก (Fracture of neck of femur)" },
];

// Mock room types
const roomTypes = [
  { id: "standard", name: "ห้องมาตรฐาน", rateBkk: 2500, rateProvince: 2000 },
  { id: "single", name: "ห้องเดี่ยว", rateBkk: 4000, rateProvince: 3000 },
  { id: "vip", name: "ห้อง VIP", rateBkk: 6000, rateProvince: 5000 },
  { id: "icu", name: "ICU", rateBkk: 10000, rateProvince: 8000 },
];

interface CostItem {
  id: string;
  category: string;
  description: string;
  amount: number;
}

interface UploadedFile {
  id: string;
  name: string;
  type: "PDF" | "IMAGE";
  size: string;
}

// Mock member data
const mockMember = {
  id: "M001",
  employeeId: "EMP-2024-001",
  firstName: "สมศักดิ์",
  lastName: "รุ่งเรือง",
  nationalId: "1100700123456",
  dateOfBirth: "1985-03-15",
  relationship: "SELF" as const,
  status: "ACTIVE" as const,
  company: "บริษัท ABC จำกัด",
  plan: "Platinum Plus",
  ipdLimit: 500000,
  ipdUsed: 50000,
  ipdRemaining: 450000,
  roomLimitBkk: 4000,
  roomLimitProvince: 3000,
  walletType: "SHARED" as const,
  familyMembers: ["สมศักดิ์ (ตนเอง)", "สมหญิง (คู่สมรส)", "น้องมิน (บุตร)"],
};

const IPDPreAuth = () => {
  const [searchParams] = useSearchParams();
  const [searchId, setSearchId] = useState("");
  const [member, setMember] = useState<typeof mockMember | null>(null);

  // Auto-search from query param
  useEffect(() => {
    const nid = searchParams.get("nationalId");
    if (nid) {
      setSearchId(nid);
      if (nid === "1100700123456" || nid.length === 13) {
        setMember(mockMember);
      }
    }
  }, [searchParams]);
  const [selectedIcd, setSelectedIcd] = useState("");
  const [icdSearch, setIcdSearch] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [admissionDate, setAdmissionDate] = useState("");
  const [estimatedDays, setEstimatedDays] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [notes, setNotes] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const [costItems, setCostItems] = useState<CostItem[]>([
    { id: "1", category: "ค่าห้อง", description: "ค่าห้องพัก (ตามจำนวนวัน)", amount: 0 },
    { id: "2", category: "ค่าแพทย์", description: "ค่าแพทย์ผ่าตัด / หัตถการ", amount: 0 },
    { id: "3", category: "ค่ายา", description: "ค่ายาและเวชภัณฑ์", amount: 0 },
    { id: "4", category: "ค่า Lab", description: "ค่าตรวจทางห้องปฏิบัติการ", amount: 0 },
    { id: "5", category: "ค่าผ่าตัด", description: "ค่าห้องผ่าตัดและอุปกรณ์", amount: 0 },
  ]);

  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const hospitalZone: "BANGKOK" | "PROVINCIAL" = "BANGKOK";

  // Search member
  const handleSearch = () => {
    if (!searchId.trim()) {
      toast.error("กรุณากรอกเลขบัตรประชาชน");
      return;
    }
    if (searchId === "1100700123456") {
      setMember(mockMember);
      toast.success("พบข้อมูลสมาชิก");
    } else {
      setMember(null);
      toast.error("ไม่พบข้อมูลสมาชิก กรุณาตรวจสอบเลขบัตรประชาชน");
    }
  };

  // Filtered ICD codes
  const filteredIcd = icdCodes.filter(
    (c) =>
      c.code.toLowerCase().includes(icdSearch.toLowerCase()) ||
      c.desc.toLowerCase().includes(icdSearch.toLowerCase())
  );

  // Cost calculations
  const totalEstimated = costItems.reduce((sum, item) => sum + item.amount, 0);
  const roomType = roomTypes.find((r) => r.id === selectedRoom);
  const roomRate = roomType
    ? hospitalZone === "BANGKOK"
      ? roomType.rateBkk
      : roomType.rateProvince
    : 0;
  const roomLimit = member
    ? hospitalZone === "BANGKOK"
      ? member.roomLimitBkk
      : member.roomLimitProvince
    : 0;
  const days = parseInt(estimatedDays) || 0;
  const roomCost = roomRate * days;
  const roomExcess = Math.max(0, (roomRate - roomLimit) * days);

  // Auto-calculate room cost
  const updateRoomCost = () => {
    if (roomRate && days) {
      setCostItems((prev) =>
        prev.map((item) =>
          item.id === "1" ? { ...item, amount: roomCost } : item
        )
      );
    }
  };

  // Eligibility check
  const ipdRemaining = member ? member.ipdRemaining : 0;
  const coveredAmount = Math.min(totalEstimated - roomExcess, ipdRemaining);
  const excessAmount = totalEstimated - coveredAmount;
  const isOverLimit = totalEstimated > ipdRemaining + roomExcess;

  // Cost item handlers
  const updateCostItem = (id: string, amount: number) => {
    setCostItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, amount } : item))
    );
  };

  const addCostItem = () => {
    const newId = (costItems.length + 1).toString();
    setCostItems([
      ...costItems,
      { id: newId, category: "อื่นๆ", description: "", amount: 0 },
    ]);
  };

  const removeCostItem = (id: string) => {
    setCostItems((prev) => prev.filter((item) => item.id !== id));
  };

  // File upload mock
  const handleFileUpload = () => {
    const mockFiles: UploadedFile[] = [
      ...uploadedFiles,
      {
        id: Date.now().toString(),
        name: `medical_report_${uploadedFiles.length + 1}.pdf`,
        type: "PDF",
        size: "1.2 MB",
      },
    ];
    setUploadedFiles(mockFiles);
    toast.success("อัปโหลดเอกสารสำเร็จ");
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  // Submit
  const handleSubmit = () => {
    if (!member) return;
    if (!selectedIcd) {
      toast.error("กรุณาเลือกรหัส ICD-10");
      return;
    }
    if (!admissionDate) {
      toast.error("กรุณาระบุวันที่เข้ารักษา");
      return;
    }
    if (!estimatedDays || days <= 0) {
      toast.error("กรุณาระบุจำนวนวันพักรักษาตัว");
      return;
    }
    if (!selectedRoom) {
      toast.error("กรุณาเลือกประเภทห้อง");
      return;
    }
    if (totalEstimated <= 0) {
      toast.error("กรุณากรอกประมาณการค่าใช้จ่าย");
      return;
    }
    setShowConfirm(true);
  };

  const confirmSubmit = () => {
    setShowConfirm(false);
    toast.success("ส่งคำขอ Pre-Authorization สำเร็จ", {
      description: `เลขที่อ้างอิง: PA-${Date.now().toString().slice(-8)}`,
    });
    // Reset form
    setMember(null);
    setSearchId("");
    setSelectedIcd("");
    setDiagnosis("");
    setAdmissionDate("");
    setEstimatedDays("");
    setSelectedRoom("");
    setDoctorName("");
    setNotes("");
    setCostItems([
      { id: "1", category: "ค่าห้อง", description: "ค่าห้องพัก (ตามจำนวนวัน)", amount: 0 },
      { id: "2", category: "ค่าแพทย์", description: "ค่าแพทย์ผ่าตัด / หัตถการ", amount: 0 },
      { id: "3", category: "ค่ายา", description: "ค่ายาและเวชภัณฑ์", amount: 0 },
      { id: "4", category: "ค่า Lab", description: "ค่าตรวจทางห้องปฏิบัติการ", amount: 0 },
      { id: "5", category: "ค่าผ่าตัด", description: "ค่าห้องผ่าตัดและอุปกรณ์", amount: 0 },
    ]);
    setUploadedFiles([]);
  };

  const selectedIcdObj = icdCodes.find((c) => c.code === selectedIcd);

  return (
    <PortalLayout portalType="hospital">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Pre-Authorization Request (IPD)
            </h1>
            <p className="text-sm text-muted-foreground">
              ขอเข้ารักษาตัวเป็นผู้ป่วยใน — ตรวจสอบสิทธิ์และประมาณการค่าใช้จ่าย
            </p>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20">
            <BedDouble className="w-3 h-3 mr-1" />
            ผู้ป่วยใน (IPD)
          </Badge>
        </div>

        {/* Step 1: Search Member */}
        <Card className="fluent-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                1
              </div>
              ค้นหาผู้ป่วย
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="เลขบัตรประชาชน 13 หลัก (ทดสอบ: 1100700123456)"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-10"
                  maxLength={13}
                />
              </div>
              <Button onClick={handleSearch} variant="fluent">
                <Search className="w-4 h-4 mr-1" />
                ค้นหา
              </Button>
            </div>

            {member && (
              <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Member Info */}
                <Card className="border border-border/50 bg-muted/30">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {member.firstName} {member.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.nationalId}
                        </p>
                      </div>
                      <Badge className="ml-auto bg-success/10 text-success text-xs">
                        ACTIVE
                      </Badge>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">รหัสพนักงาน</span>
                        <p className="font-medium text-foreground">{member.employeeId}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">แผน</span>
                        <p className="font-medium text-foreground">{member.plan}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">บริษัท</span>
                        <p className="font-medium text-foreground">{member.company}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">ความสัมพันธ์</span>
                        <p className="font-medium text-foreground">ตนเอง</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* IPD Wallet */}
                <Card className="border border-border/50 bg-muted/30">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-foreground">วงเงิน IPD</span>
                      </div>
                      {member.walletType === "SHARED" && (
                        <Badge variant="outline" className="text-xs">
                          Shared Limit
                        </Badge>
                      )}
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">ใช้ไป</span>
                        <span className="text-foreground">
                          {member.ipdUsed.toLocaleString()} / {member.ipdLimit.toLocaleString()} ฿
                        </span>
                      </div>
                      <Progress
                        value={(member.ipdUsed / member.ipdLimit) * 100}
                        className="h-2"
                      />
                    </div>
                    <div className="bg-success/5 border border-success/20 rounded-md p-2 text-center">
                      <span className="text-xs text-muted-foreground">คงเหลือ</span>
                      <p className="text-lg font-bold text-success">
                        ฿{member.ipdRemaining.toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Room Limit */}
                <Card className="border border-border/50 bg-muted/30">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">สิทธิ์ค่าห้อง / คืน</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                        <span className="text-xs text-muted-foreground">กรุงเทพฯ</span>
                        <span className="text-sm font-semibold text-foreground">
                          ฿{member.roomLimitBkk.toLocaleString()}/คืน
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                        <span className="text-xs text-muted-foreground">ต่างจังหวัด</span>
                        <span className="text-sm font-semibold text-foreground">
                          ฿{member.roomLimitProvince.toLocaleString()}/คืน
                        </span>
                      </div>
                    </div>
                    {member.walletType === "SHARED" && (
                      <div className="text-xs text-muted-foreground">
                        <span className="font-medium">ใช้ร่วม:</span>{" "}
                        {member.familyMembers.join(", ")}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>

        {member && (
          <>
            {/* Step 2: Diagnosis & ICD-10 */}
            <Card className="fluent-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  การวินิจฉัยและรหัส ICD-10
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* ICD-10 Selection */}
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-foreground">
                      รหัส ICD-10 <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      placeholder="ค้นหารหัส ICD-10 หรือชื่อโรค..."
                      value={icdSearch}
                      onChange={(e) => setIcdSearch(e.target.value)}
                      className="text-sm"
                    />
                    <div className="max-h-40 overflow-y-auto border border-border rounded-md fluent-scrollbar">
                      {filteredIcd.map((icd) => (
                        <button
                          key={icd.code}
                          className={`w-full text-left px-3 py-2 text-xs hover:bg-accent/50 transition-colors border-b border-border/30 last:border-0 ${
                            selectedIcd === icd.code
                              ? "bg-primary/10 text-primary"
                              : "text-foreground"
                          }`}
                          onClick={() => {
                            setSelectedIcd(icd.code);
                            setIcdSearch("");
                          }}
                        >
                          <span className="font-mono font-semibold">{icd.code}</span>
                          <span className="ml-2 text-muted-foreground">{icd.desc}</span>
                        </button>
                      ))}
                    </div>
                    {selectedIcdObj && (
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        {selectedIcdObj.code} — {selectedIcdObj.desc}
                      </Badge>
                    )}
                  </div>

                  {/* Diagnosis & Details */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-foreground">
                        อาการ / รายละเอียดการวินิจฉัย <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        placeholder="บรรยายอาการ สาเหตุ และผลการตรวจ..."
                        value={diagnosis}
                        onChange={(e) => setDiagnosis(e.target.value)}
                        className="min-h-[80px] text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-foreground">
                        แพทย์เจ้าของไข้
                      </Label>
                      <Input
                        placeholder="ชื่อแพทย์ผู้รักษา"
                        value={doctorName}
                        onChange={(e) => setDoctorName(e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 3: Admission Details */}
            <Card className="fluent-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  รายละเอียดการเข้าพักรักษาตัว
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-foreground">
                      วันที่เข้ารักษา <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      type="date"
                      value={admissionDate}
                      onChange={(e) => setAdmissionDate(e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-foreground">
                      ระยะเวลา (วัน) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      type="number"
                      placeholder="จำนวนวัน"
                      value={estimatedDays}
                      onChange={(e) => {
                        setEstimatedDays(e.target.value);
                        // Auto-recalculate room cost
                        const d = parseInt(e.target.value) || 0;
                        if (roomRate && d > 0) {
                          setCostItems((prev) =>
                            prev.map((item) =>
                              item.id === "1"
                                ? { ...item, amount: roomRate * d }
                                : item
                            )
                          );
                        }
                      }}
                      min={1}
                      className="text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-foreground">
                      ประเภทห้อง <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={selectedRoom}
                      onValueChange={(val) => {
                        setSelectedRoom(val);
                        const rt = roomTypes.find((r) => r.id === val);
                        if (rt && days > 0) {
                          const rate =
                            hospitalZone === "BANGKOK"
                              ? rt.rateBkk
                              : rt.rateProvince;
                          setCostItems((prev) =>
                            prev.map((item) =>
                              item.id === "1"
                                ? { ...item, amount: rate * days }
                                : item
                            )
                          );
                        }
                      }}
                    >
                      <SelectTrigger className="text-sm">
                        <SelectValue placeholder="เลือกประเภทห้อง" />
                      </SelectTrigger>
                      <SelectContent>
                        {roomTypes.map((rt) => (
                          <SelectItem key={rt.id} value={rt.id}>
                            <span>{rt.name}</span>
                            <span className="ml-2 text-muted-foreground">
                              (฿
                              {hospitalZone === "BANGKOK"
                                ? rt.rateBkk.toLocaleString()
                                : rt.rateProvince.toLocaleString()}
                              /คืน)
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-foreground">
                      โซนโรงพยาบาล
                    </Label>
                    <div className="flex items-center h-10 px-3 border border-border rounded-md bg-muted/30 text-sm text-foreground">
                      <Badge variant="outline" className="text-xs">
                        {hospitalZone === "BANGKOK" ? "กรุงเทพฯ" : "ต่างจังหวัด"}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Room rate warning */}
                {roomRate > 0 && roomRate > roomLimit && (
                  <div className="mt-3 flex items-start gap-2 p-3 bg-warning/5 border border-warning/20 rounded-md">
                    <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-semibold text-warning">ค่าห้องเกินสิทธิ์</p>
                      <p className="text-muted-foreground">
                        ค่าห้อง ฿{roomRate.toLocaleString()}/คืน เกินสิทธิ์ ฿
                        {roomLimit.toLocaleString()}/คืน — ส่วนเกิน ฿
                        {(roomRate - roomLimit).toLocaleString()}/คืน (รวม {days} คืน
                        = ฿{roomExcess.toLocaleString()}) ผู้ป่วยต้องรับผิดชอบเอง
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Step 4: Cost Estimation */}
            <Card className="fluent-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    4
                  </div>
                  <Calculator className="w-4 h-4" />
                  ประมาณการค่าใช้จ่าย
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table className="compact-table">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[140px]">หมวด</TableHead>
                      <TableHead>รายละเอียด</TableHead>
                      <TableHead className="w-[160px] text-right">จำนวนเงิน (฿)</TableHead>
                      <TableHead className="w-[50px]" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {costItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="text-xs font-medium text-foreground">
                          {item.category}
                        </TableCell>
                        <TableCell>
                          <Input
                            value={item.description}
                            onChange={(e) =>
                              setCostItems((prev) =>
                                prev.map((ci) =>
                                  ci.id === item.id
                                    ? { ...ci, description: e.target.value }
                                    : ci
                                )
                              )
                            }
                            className="h-8 text-xs"
                            placeholder="รายละเอียด"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={item.amount || ""}
                            onChange={(e) =>
                              updateCostItem(
                                item.id,
                                parseFloat(e.target.value) || 0
                              )
                            }
                            className="h-8 text-xs text-right"
                            placeholder="0.00"
                            readOnly={item.id === "1"}
                          />
                        </TableCell>
                        <TableCell>
                          {!["1", "2", "3", "4", "5"].includes(item.id) && (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => removeCostItem(item.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="flex justify-between items-center mt-3">
                  <Button
                    variant="fluent-outline"
                    size="sm"
                    onClick={addCostItem}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    เพิ่มรายการ
                  </Button>
                  <div className="text-right">
                    <span className="text-xs text-muted-foreground">รวมประมาณการ</span>
                    <p className="text-lg font-bold text-foreground">
                      ฿{totalEstimated.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Eligibility Summary */}
                <Separator className="my-4" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-md bg-muted/30 border border-border/50 text-center">
                    <span className="text-xs text-muted-foreground block">วงเงินคงเหลือ</span>
                    <p className="text-base font-bold text-foreground">
                      ฿{ipdRemaining.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 rounded-md bg-success/5 border border-success/20 text-center">
                    <span className="text-xs text-muted-foreground block">สิทธิ์ครอบคลุม</span>
                    <p className="text-base font-bold text-success">
                      ฿{coveredAmount.toLocaleString()}
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-md text-center ${
                      excessAmount > 0
                        ? "bg-warning/5 border border-warning/20"
                        : "bg-muted/30 border border-border/50"
                    }`}
                  >
                    <span className="text-xs text-muted-foreground block">ส่วนเกินผู้ป่วย</span>
                    <p
                      className={`text-base font-bold ${
                        excessAmount > 0 ? "text-warning" : "text-foreground"
                      }`}
                    >
                      ฿{excessAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                {isOverLimit && (
                  <div className="mt-3 flex items-start gap-2 p-3 bg-destructive/5 border border-destructive/20 rounded-md">
                    <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-semibold text-destructive">
                        ค่าใช้จ่ายเกินวงเงินสิทธิ์
                      </p>
                      <p className="text-muted-foreground">
                        ประมาณการเกินวงเงินคงเหลือ ส่วนเกิน ฿
                        {excessAmount.toLocaleString()} ผู้ป่วยต้องรับผิดชอบเพิ่มเติม
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Step 5: Documents */}
            <Card className="fluent-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    5
                  </div>
                  <FileUp className="w-4 h-4" />
                  แนบเอกสาร
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-md p-6 text-center">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">
                    ลากไฟล์มาวางที่นี่ หรือ
                  </p>
                  <Button
                    variant="fluent-outline"
                    size="sm"
                    onClick={handleFileUpload}
                  >
                    <FileUp className="w-3 h-3 mr-1" />
                    เลือกไฟล์
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    รองรับ PDF, JPG, PNG — ขนาดไม่เกิน 10 MB ต่อไฟล์
                  </p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-2 bg-muted/30 rounded-md border border-border/50"
                      >
                        <div className="flex items-center gap-2">
                          {file.type === "PDF" ? (
                            <FileText className="w-4 h-4 text-destructive" />
                          ) : (
                            <Image className="w-4 h-4 text-primary" />
                          )}
                          <div>
                            <p className="text-xs font-medium text-foreground">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{file.size}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => removeFile(file.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Notes */}
                <div className="mt-4 space-y-2">
                  <Label className="text-xs font-medium text-foreground">
                    หมายเหตุเพิ่มเติม
                  </Label>
                  <Textarea
                    placeholder="ข้อมูลเพิ่มเติมสำหรับการพิจารณา..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[60px] text-sm"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Submit */}
            <div className="flex justify-end gap-3 pb-4">
              <Button
                variant="fluent-outline"
                onClick={() => {
                  setMember(null);
                  setSearchId("");
                }}
              >
                ยกเลิก
              </Button>
              <Button variant="fluent" onClick={handleSubmit}>
                <Send className="w-4 h-4 mr-1" />
                ส่งคำขอ Pre-Authorization
              </Button>
            </div>
          </>
        )}

        {/* Confirmation Dialog */}
        <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-base font-semibold text-foreground">
                ยืนยันส่งคำขอ Pre-Authorization
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">ผู้ป่วย</span>
                  <p className="font-medium text-foreground">
                    {member?.firstName} {member?.lastName}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">ICD-10</span>
                  <p className="font-medium text-foreground">
                    {selectedIcdObj?.code} — {selectedIcdObj?.desc?.split("(")[0]}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">วันที่เข้ารักษา</span>
                  <p className="font-medium text-foreground">{admissionDate}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">ระยะเวลา</span>
                  <p className="font-medium text-foreground">{estimatedDays} วัน</p>
                </div>
                <div>
                  <span className="text-muted-foreground">ประเภทห้อง</span>
                  <p className="font-medium text-foreground">
                    {roomTypes.find((r) => r.id === selectedRoom)?.name}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">เอกสารแนบ</span>
                  <p className="font-medium text-foreground">{uploadedFiles.length} ไฟล์</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-2 bg-muted/30 rounded-md">
                  <span className="text-xs text-muted-foreground block">ประมาณการ</span>
                  <p className="font-bold text-foreground">฿{totalEstimated.toLocaleString()}</p>
                </div>
                <div className="p-2 bg-success/5 rounded-md">
                  <span className="text-xs text-muted-foreground block">สิทธิ์ครอบคลุม</span>
                  <p className="font-bold text-success">฿{coveredAmount.toLocaleString()}</p>
                </div>
                <div className="p-2 bg-warning/5 rounded-md">
                  <span className="text-xs text-muted-foreground block">ส่วนเกิน</span>
                  <p className="font-bold text-warning">฿{excessAmount.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-start gap-2 p-3 bg-info/5 border border-info/20 rounded-md">
                <CheckCircle className="w-4 h-4 text-info shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  เมื่อส่งคำขอแล้ว ระบบจะ <span className="font-semibold text-foreground">จองวงเงิน (Reserve)</span> ไว้
                  จนกว่า Back Office จะอนุมัติหรือปฏิเสธ
                </p>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="fluent-outline" onClick={() => setShowConfirm(false)}>
                ย้อนกลับ
              </Button>
              <Button variant="fluent" onClick={confirmSubmit}>
                <Send className="w-4 h-4 mr-1" />
                ยืนยันส่งคำขอ
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </PortalLayout>
  );
};

export default IPDPreAuth;
