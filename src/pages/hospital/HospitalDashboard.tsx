import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ClaimTable } from "@/components/dashboard/ClaimTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  FileText,
  ClipboardCheck,
  AlertCircle,
  Clock,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";
import { Claim } from "@/types";

// Mock data
const mockClaims: Claim[] = [
  {
    id: "1",
    claimNumber: "CLM-2024-0001",
    memberId: "M001",
    memberName: "สมศักดิ์ วงศ์สกุล",
    claimType: "IPD",
    status: "PRE_AUTH_PENDING",
    hospitalName: "รพ.กรุงเทพ",
    diagnosis: "ไส้ติ่งอักเสบ",
    icdCode: "K35",
    requestedAmount: 85000,
    documents: [],
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
    slaDeadline: "2024-01-15T14:30:00Z",
  },
  {
    id: "2",
    claimNumber: "CLM-2024-0002",
    memberId: "M002",
    memberName: "วิภา แสงทอง",
    claimType: "OPD",
    status: "APPROVED",
    hospitalName: "รพ.กรุงเทพ",
    diagnosis: "ไข้หวัดใหญ่",
    icdCode: "J11",
    requestedAmount: 2500,
    approvedAmount: 2500,
    documents: [],
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-01-15T11:00:00Z",
  },
  {
    id: "3",
    claimNumber: "CLM-2024-0003",
    memberId: "M003",
    memberName: "ประสิทธิ์ มั่นคง",
    claimType: "IPD",
    status: "CLAIM_SUBMITTED",
    hospitalName: "รพ.กรุงเทพ",
    diagnosis: "ผ่าตัดหมอนรองกระดูก",
    icdCode: "M51",
    requestedAmount: 180000,
    documents: [],
    createdAt: "2024-01-14T15:00:00Z",
    updatedAt: "2024-01-15T08:00:00Z",
  },
];

export default function HospitalDashboard() {
  return (
    <PortalLayout portalType="hospital">
      <div className="space-y-4 animate-fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">แดชบอร์ด</h1>
            <p className="text-sm text-muted-foreground">
              โรงพยาบาลกรุงเทพ • วันที่ 15 ม.ค. 2567
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="fluent-secondary" className="gap-2">
              <Search className="w-4 h-4" />
              ตรวจสอบสิทธิ์
            </Button>
            <Button variant="fluent" className="gap-2">
              <FileText className="w-4 h-4" />
              ส่งเคลมใหม่
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="เคลมวันนี้"
            value="24"
            icon={FileText}
            variant="primary"
            trend={{ value: 12, isPositive: true }}
            subtitle="เทียบกับเมื่อวาน"
          />
          <StatsCard
            title="รอ Pre-auth"
            value="5"
            icon={Clock}
            variant="warning"
          />
          <StatsCard
            title="อนุมัติแล้ว"
            value="18"
            icon={ClipboardCheck}
            variant="success"
          />
          <StatsCard
            title="ยอดวางบิล"
            value="฿1.2M"
            icon={TrendingUp}
            variant="default"
            trend={{ value: 8, isPositive: true }}
          />
        </div>

        {/* Quick Actions & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Pending Pre-auth Alert */}
          <Card variant="fluent" className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-warning" />
                  เคสรอดำเนินการ
                </CardTitle>
                <Badge variant="warning">5 เคส</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { id: "PA-001", name: "สมศักดิ์ วงศ์สกุล", time: "2 ชม.", type: "IPD", urgent: true },
                  { id: "PA-002", name: "มานี มั่งมี", time: "4 ชม.", type: "IPD", urgent: false },
                  { id: "PA-003", name: "สุดา รักดี", time: "6 ชม.", type: "OPD", urgent: false },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {item.id} • {item.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs flex items-center gap-1 ${
                          item.urgent ? "text-destructive" : "text-muted-foreground"
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </span>
                      <Button variant="ghost" size="sm" className="h-7">
                        ดูรายละเอียด
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Today's Summary */}
          <Card variant="fluent">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">สรุปวันนี้</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm text-muted-foreground">ตรวจสอบสิทธิ์</span>
                <span className="text-sm font-semibold">156 ครั้ง</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm text-muted-foreground">OPD Transactions</span>
                <span className="text-sm font-semibold">89 รายการ</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm text-muted-foreground">IPD Admissions</span>
                <span className="text-sm font-semibold">12 ราย</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">ยอดรวมวันนี้</span>
                <span className="text-sm font-semibold text-primary">฿485,200</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Claims Table */}
        <ClaimTable claims={mockClaims} title="ธุรกรรมล่าสุด" showSLA />
      </div>
    </PortalLayout>
  );
}
