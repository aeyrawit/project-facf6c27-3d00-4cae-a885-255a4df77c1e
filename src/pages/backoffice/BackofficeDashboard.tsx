import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ClaimTable } from "@/components/dashboard/ClaimTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Timer,
  Zap,
  Volume2,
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
    slaDeadline: "2024-01-15T12:30:00Z",
  },
  {
    id: "2",
    claimNumber: "CLM-2024-0002",
    memberId: "M002",
    memberName: "มานะ ตั้งใจ",
    claimType: "IPD",
    status: "PRE_AUTH_PENDING",
    hospitalName: "รพ.รามา",
    diagnosis: "ผ่าตัดข้อเข่า",
    icdCode: "M17",
    requestedAmount: 250000,
    documents: [],
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-01-15T09:00:00Z",
    slaDeadline: "2024-01-15T13:00:00Z",
  },
  {
    id: "3",
    claimNumber: "CLM-2024-0003",
    memberId: "M003",
    memberName: "สุดา รักดี",
    claimType: "REIMBURSEMENT",
    status: "REQ_DOCS",
    hospitalName: "คลินิก ABC",
    diagnosis: "ตรวจสุขภาพ",
    icdCode: "Z00",
    requestedAmount: 5000,
    documents: [],
    createdAt: "2024-01-14T15:00:00Z",
    updatedAt: "2024-01-15T08:00:00Z",
  },
];

export default function BackofficeDashboard() {
  return (
    <PortalLayout portalType="backoffice">
      <div className="space-y-4 animate-fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">ศูนย์ควบคุม Back Office</h1>
            <p className="text-sm text-muted-foreground">
              TPA Management Console • วันที่ 15 ม.ค. 2567
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="fluent-outline" className="gap-2">
              <Volume2 className="w-4 h-4" />
              เปิดเสียงแจ้งเตือน
            </Button>
            <Button variant="fluent" className="gap-2">
              <Zap className="w-4 h-4" />
              เคสเร่งด่วน
              <Badge variant="destructive" className="ml-1">3</Badge>
            </Button>
          </div>
        </div>

        {/* Urgent Alert Banner */}
        <Card variant="fluent" className="border-l-4 border-l-destructive bg-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-destructive/10 rounded-md">
                  <AlertTriangle className="w-5 h-5 text-destructive animate-pulse-subtle" />
                </div>
                <div>
                  <p className="font-semibold text-destructive">3 เคสใกล้เกิน SLA</p>
                  <p className="text-sm text-muted-foreground">
                    ต้องดำเนินการภายใน 2 ชั่วโมง
                  </p>
                </div>
              </div>
              <Button variant="destructive" size="sm">
                ดำเนินการทันที
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatsCard
            title="รอพิจารณา"
            value="28"
            icon={Clock}
            variant="warning"
          />
          <StatsCard
            title="อนุมัติวันนี้"
            value="45"
            icon={CheckCircle}
            variant="success"
          />
          <StatsCard
            title="ปฏิเสธวันนี้"
            value="3"
            icon={XCircle}
            variant="destructive"
          />
          <StatsCard
            title="ยอดอนุมัติ"
            value="฿2.8M"
            icon={TrendingUp}
            variant="primary"
          />
          <StatsCard
            title="เวลาเฉลี่ย"
            value="1.5 ชม."
            icon={Timer}
            variant="default"
            trend={{ value: 15, isPositive: true }}
            subtitle="เร็วกว่า SLA"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Pending Queue */}
          <Card variant="fluent" className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="w-4 h-4 text-warning" />
                  คิวรอพิจารณา
                </CardTitle>
                <div className="flex gap-2">
                  <Badge variant="pending">Pre-auth 12</Badge>
                  <Badge variant="info">Claim 16</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ClaimTable claims={mockClaims} title="" showSLA />
            </CardContent>
          </Card>

          {/* Right Sidebar */}
          <div className="space-y-4">
            {/* SLA Performance */}
            <Card variant="fluent">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">SLA Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Pre-auth (4 ชม.)</span>
                    <span className="font-medium text-success">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Claim Review (24 ชม.)</span>
                    <span className="font-medium text-success">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Payment (48 ชม.)</span>
                    <span className="font-medium text-warning">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Fraud Alerts */}
            <Card variant="fluent">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-warning" />
                    แจ้งเตือนทุจริต
                  </CardTitle>
                  <Badge variant="warning">2</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-md bg-warning/5 border border-warning/20">
                  <p className="text-sm font-medium">Split Bill ที่น่าสงสัย</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    พบ 3 ใบเสร็จแยกในวันเดียวกัน - รพ.ABC
                  </p>
                  <Button variant="ghost" size="compact" className="mt-2 text-warning">
                    ตรวจสอบ
                  </Button>
                </div>
                <div className="p-3 rounded-md bg-warning/5 border border-warning/20">
                  <p className="text-sm font-medium">ใช้สิทธิ์ถี่ผิดปกติ</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Member ID: M-1234 - 8 ครั้ง/เดือน
                  </p>
                  <Button variant="ghost" size="compact" className="mt-2 text-warning">
                    ตรวจสอบ
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Team Workload */}
            <Card variant="fluent">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">ภาระงานทีม</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "สมชาย", cases: 8, avatar: "SC" },
                  { name: "วิภา", cases: 12, avatar: "WP" },
                  { name: "มานะ", cases: 6, avatar: "MN" },
                ].map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                        {member.avatar}
                      </div>
                      <span className="text-sm">{member.name}</span>
                    </div>
                    <Badge variant="secondary">{member.cases} เคส</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
