import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  User,
  CreditCard,
  Shield,
  Wallet,
  AlertCircle,
  CheckCircle2,
  Users,
  Calendar,
  Building2,
  FileText,
  ClipboardList,
} from "lucide-react";
import { Member, Wallet as WalletType, BenefitPlan } from "@/types";

// Mock data for demonstration
const mockMember: Member = {
  id: "M001",
  employeeId: "EMP001",
  firstName: "สมชาย",
  lastName: "ใจดี",
  nationalId: "1234567890123",
  dateOfBirth: "1985-03-15",
  relationship: "SELF",
  familyGroupId: "FAM001",
  photoUrl: "",
  status: "ACTIVE",
  effectiveDate: "2024-01-01",
};

const mockFamilyMembers: Member[] = [
  mockMember,
  {
    id: "M002",
    employeeId: "EMP001",
    firstName: "สมหญิง",
    lastName: "ใจดี",
    nationalId: "1234567890124",
    dateOfBirth: "1988-07-20",
    relationship: "SPOUSE",
    familyGroupId: "FAM001",
    status: "ACTIVE",
    effectiveDate: "2024-01-01",
  },
  {
    id: "M003",
    employeeId: "EMP001",
    firstName: "น้องน้อย",
    lastName: "ใจดี",
    nationalId: "1234567890125",
    dateOfBirth: "2015-11-10",
    relationship: "CHILD",
    familyGroupId: "FAM001",
    status: "ACTIVE",
    effectiveDate: "2024-01-01",
  },
];

const mockWallets: WalletType[] = [
  {
    id: "W001",
    walletType: "INDIVIDUAL",
    benefitType: "OPD",
    totalLimit: 30000,
    usedAmount: 8500,
    reservedAmount: 0,
    availableBalance: 21500,
    memberIds: ["M001"],
    policyYear: "2024",
  },
  {
    id: "W002",
    walletType: "SHARED",
    benefitType: "IPD",
    totalLimit: 500000,
    usedAmount: 50000,
    reservedAmount: 25000,
    availableBalance: 425000,
    memberIds: ["M001", "M002", "M003"],
    policyYear: "2024",
  },
  {
    id: "W003",
    walletType: "INDIVIDUAL",
    benefitType: "DENTAL",
    totalLimit: 10000,
    usedAmount: 3000,
    reservedAmount: 0,
    availableBalance: 7000,
    memberIds: ["M001"],
    policyYear: "2024",
  },
];

const mockPlan: BenefitPlan = {
  id: "PLAN001",
  name: "แผนสวัสดิการ Executive Plus",
  description: "แผนสวัสดิการระดับผู้บริหาร ครอบคลุมทุกการรักษา",
  planType: "OPD",
  limits: [],
  exclusions: [
    "การรักษาเพื่อความสวยงาม",
    "การผ่าตัดแปลงเพศ",
    "โรคที่เป็นมาก่อนทำประกัน (Pre-existing)",
  ],
  effectiveDate: "2024-01-01",
  expiryDate: "2024-12-31",
};

export default function CheckEligibility() {
  const navigate = useNavigate();
  const [nationalId, setNationalId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<Member | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!nationalId.trim()) return;
    
    setIsSearching(true);
    setHasSearched(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    if (nationalId === "1234567890123" || nationalId.length === 13) {
      setSearchResult(mockMember);
    } else {
      setSearchResult(null);
    }
    
    setIsSearching(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("th-TH", {
      style: "currency",
      currency: "THB",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getRelationshipLabel = (relationship: Member["relationship"]) => {
    const labels = {
      SELF: "พนักงาน",
      SPOUSE: "คู่สมรส",
      CHILD: "บุตร",
      PARENT: "บิดา/มารดา",
    };
    return labels[relationship];
  };

  const getWalletTypeLabel = (type: WalletType["benefitType"]) => {
    const labels = {
      OPD: "ผู้ป่วยนอก",
      IPD: "ผู้ป่วยใน",
      DENTAL: "ทันตกรรม",
      ALL: "ทั้งหมด",
    };
    return labels[type];
  };

  const getWalletUsagePercent = (wallet: WalletType) => {
    return ((wallet.usedAmount + wallet.reservedAmount) / wallet.totalLimit) * 100;
  };

  return (
    <PortalLayout portalType="hospital">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-foreground">ตรวจสอบสิทธิ์</h1>
            <p className="text-sm text-muted-foreground">
              ค้นหาและตรวจสอบสิทธิ์การรักษาของผู้ป่วย
            </p>
          </div>
        </div>

        {/* Search Card */}
        <Card className="fluent-card">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="กรอกเลขบัตรประชาชน 13 หลัก หรือ หมายเลข Passport"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-9 h-10"
                />
              </div>
              <Button
                onClick={handleSearch}
                disabled={isSearching || !nationalId.trim()}
                className="h-10 px-6"
              >
                {isSearching ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    ค้นหา
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {hasSearched && !isSearching && (
          <>
            {searchResult ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Member Info */}
                <Card className="fluent-card lg:col-span-1">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <User className="w-4 h-4" />
                      ข้อมูลผู้ป่วย
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Photo & Basic Info */}
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-24 bg-muted rounded-md flex items-center justify-center border">
                        <User className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-semibold text-lg">
                          {searchResult.firstName} {searchResult.lastName}
                        </h3>
                        <Badge variant="success" className="text-xs">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          สิทธิ์ใช้งานได้
                        </Badge>
                        <p className="text-xs text-muted-foreground">
                          {getRelationshipLabel(searchResult.relationship)}
                        </p>
                      </div>
                    </div>

                    <Separator />

                    {/* Details */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CreditCard className="w-4 h-4" />
                        <span>เลขบัตร:</span>
                        <span className="text-foreground font-medium">
                          {searchResult.nationalId}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>วันเกิด:</span>
                        <span className="text-foreground">
                          {formatDate(searchResult.dateOfBirth)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        <span>รหัสพนักงาน:</span>
                        <span className="text-foreground">
                          {searchResult.employeeId}
                        </span>
                      </div>
                    </div>

                    <Separator />

                    {/* Plan Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Shield className="w-4 h-4 text-primary" />
                        <span className="font-medium">{mockPlan.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        มีผล: {formatDate(mockPlan.effectiveDate)} - {formatDate(mockPlan.expiryDate)}
                      </p>
                    </div>

                    {/* Family Members */}
                    <Separator />
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Users className="w-4 h-4" />
                        สมาชิกในครอบครัว ({mockFamilyMembers.length})
                      </div>
                      <div className="space-y-1">
                        {mockFamilyMembers.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center justify-between text-xs p-2 rounded-md bg-muted/50"
                          >
                            <span>
                              {member.firstName} {member.lastName}
                            </span>
                            <Badge variant="outline" className="text-[10px]">
                              {getRelationshipLabel(member.relationship)}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Wallet & Benefits */}
                <div className="lg:col-span-2 space-y-4">
                  {/* Wallet Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {mockWallets.map((wallet) => (
                      <Card key={wallet.id} className="fluent-card">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Wallet className="w-4 h-4 text-primary" />
                              <span className="text-sm font-medium">
                                {getWalletTypeLabel(wallet.benefitType)}
                              </span>
                            </div>
                            {wallet.walletType === "SHARED" && (
                              <Badge variant="secondary" className="text-[10px]">
                                <Users className="w-3 h-3 mr-1" />
                                ใช้ร่วม
                              </Badge>
                            )}
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-2xl font-bold text-primary">
                              {formatCurrency(wallet.availableBalance)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              คงเหลือจาก {formatCurrency(wallet.totalLimit)}
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary rounded-full transition-all"
                                style={{
                                  width: `${Math.min(getWalletUsagePercent(wallet), 100)}%`,
                                }}
                              />
                            </div>
                            
                            <div className="flex justify-between text-xs text-muted-foreground">
                              <span>ใช้ไป: {formatCurrency(wallet.usedAmount)}</span>
                              {wallet.reservedAmount > 0 && (
                                <span className="text-warning">
                                  จอง: {formatCurrency(wallet.reservedAmount)}
                                </span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Conditions & Exclusions */}
                  <Card className="fluent-card border-warning/30 bg-warning/5">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-semibold flex items-center gap-2 text-warning">
                        <AlertCircle className="w-4 h-4" />
                        เงื่อนไขและข้อยกเว้นสำคัญ
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1">
                        {mockPlan.exclusions.map((exclusion, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm text-warning"
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-warning shrink-0" />
                            {exclusion}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* OPD Conditions */}
                  <Card className="fluent-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-semibold">
                        เงื่อนไขสิทธิ์ OPD
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="p-3 bg-muted/50 rounded-md">
                          <div className="text-muted-foreground text-xs mb-1">
                            วงเงินต่อครั้ง
                          </div>
                          <div className="font-semibold">
                            {formatCurrency(2000)}
                          </div>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-md">
                          <div className="text-muted-foreground text-xs mb-1">
                            จำนวนครั้ง/ปี
                          </div>
                          <div className="font-semibold">30 ครั้ง</div>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-md">
                          <div className="text-muted-foreground text-xs mb-1">
                            ใช้ไปแล้ว
                          </div>
                          <div className="font-semibold">12 ครั้ง</div>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-md">
                          <div className="text-muted-foreground text-xs mb-1">
                            คงเหลือ
                          </div>
                          <div className="font-semibold text-primary">18 ครั้ง</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      className="flex-1"
                      onClick={() => navigate(`/hospital/opd?nationalId=${searchResult.nationalId}`)}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      บันทึกการรักษา OPD
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => navigate(`/hospital/ipd?nationalId=${searchResult.nationalId}`)}
                    >
                      <ClipboardList className="w-4 h-4 mr-2" />
                      ขอ Pre-auth IPD
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              /* No Result */
              <Card className="fluent-card">
                <CardContent className="py-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-1">
                    ไม่พบข้อมูล
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    ไม่พบข้อมูลสมาชิกจากเลขบัตรประชาชน "{nationalId}"
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    กรุณาตรวจสอบความถูกต้องของข้อมูลและลองใหม่อีกครั้ง
                  </p>
                </CardContent>
              </Card>
            )}
          </>
        )}

        {/* Initial State */}
        {!hasSearched && (
          <Card className="fluent-card">
            <CardContent className="py-16 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Search className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                ตรวจสอบสิทธิ์การรักษา
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                กรอกเลขบัตรประชาชน 13 หลัก หรือหมายเลข Passport 
                เพื่อตรวจสอบสิทธิ์และวงเงินคงเหลือของผู้ป่วย
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </PortalLayout>
  );
}
