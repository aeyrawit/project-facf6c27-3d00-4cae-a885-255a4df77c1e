import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  UserPlus,
  UserMinus,
  TrendingUp,
  PieChart,
  BarChart3,
  Download,
  FileText,
  Building2,
  Calendar,
} from "lucide-react";

export default function HRDashboard() {
  return (
    <PortalLayout portalType="hr">
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">HR Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              บริษัท ABC จำกัด (มหาชน) • วันที่ 15 ม.ค. 2567
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="tonal" className="gap-2">
              <Download className="w-4 h-4" />
              Export รายงาน
            </Button>
            <Button variant="filled" className="gap-2">
              <UserPlus className="w-4 h-4" />
              เพิ่มพนักงาน
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatsCard
            title="พนักงานทั้งหมด"
            value="1,245"
            icon={Users}
            variant="primary"
            trend={{ value: 5, isPositive: true }}
            subtitle="เทียบกับเดือนก่อน"
          />
          <StatsCard
            title="ผู้ใช้สิทธิ์เดือนนี้"
            value="342"
            icon={FileText}
            variant="success"
            subtitle="27.4% ของพนักงาน"
          />
          <StatsCard
            title="Loss Ratio"
            value="68.5%"
            icon={PieChart}
            variant="warning"
            trend={{ value: 2.3, isPositive: false }}
          />
          <StatsCard
            title="ยอดเบิกเดือนนี้"
            value="฿4.2M"
            icon={TrendingUp}
            variant="default"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Usage by Department */}
          <Card variant="elevated" className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  การใช้สิทธิ์ตามแผนก
                </CardTitle>
                <Button variant="text" size="sm">
                  ดูรายละเอียด
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { dept: "ฝ่ายขาย", employees: 320, usage: 85, amount: "฿1.2M" },
                { dept: "ฝ่ายผลิต", employees: 450, usage: 72, amount: "฿980K" },
                { dept: "ฝ่ายบัญชี", employees: 85, usage: 65, amount: "฿420K" },
                { dept: "ฝ่าย IT", employees: 120, usage: 45, amount: "฿380K" },
                { dept: "ฝ่ายบุคคล", employees: 45, usage: 38, amount: "฿220K" },
              ].map((item) => (
                <div key={item.dept} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      <span className="font-semibold">{item.dept}</span>
                      <span className="text-muted-foreground">
                        ({item.employees} คน)
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">{item.usage}%</span>
                      <span className="font-bold w-20 text-right">{item.amount}</span>
                    </div>
                  </div>
                  <Progress value={item.usage} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Right Sidebar */}
          <div className="space-y-5">
            {/* Recent Activity */}
            <Card variant="elevated">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">กิจกรรมล่าสุด</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    action: "เพิ่มพนักงานใหม่",
                    name: "สมหญิง รักเรียน",
                    time: "10 นาทีที่แล้ว",
                    icon: UserPlus,
                    color: "text-success bg-success/15",
                  },
                  {
                    action: "ลาออก",
                    name: "ชาย มั่นคง",
                    time: "2 ชม.ที่แล้ว",
                    icon: UserMinus,
                    color: "text-destructive bg-destructive/15",
                  },
                  {
                    action: "อนุมัติเอกสารครอบครัว",
                    name: "วิภา แสงทอง",
                    time: "5 ชม.ที่แล้ว",
                    icon: FileText,
                    color: "text-primary bg-primary/15",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-2xl hover:bg-secondary/50 transition-colors"
                  >
                    <div className={`p-2 rounded-xl ${item.color}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.name}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Top Diseases */}
            <Card variant="elevated">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">โรคยอดนิยม</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { disease: "ไข้หวัดใหญ่", count: 145, color: "bg-primary" },
                  { disease: "ปวดหลัง", count: 98, color: "bg-warning" },
                  { disease: "ภูมิแพ้", count: 87, color: "bg-success" },
                  { disease: "ปวดศีรษะ", count: 65, color: "bg-info" },
                  { disease: "อื่นๆ", count: 120, color: "bg-muted-foreground" },
                ].map((item) => (
                  <div
                    key={item.disease}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="text-sm">{item.disease}</span>
                    </div>
                    <Badge variant="secondary">{item.count} ครั้ง</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card variant="elevated">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  กำหนดการ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <p className="text-sm font-semibold">ต่อสัญญาประกันกลุ่ม</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    หมดอายุ: 31 มี.ค. 2567
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-warning/10 border border-warning/20">
                  <p className="text-sm font-semibold">ตรวจสุขภาพประจำปี</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    15-28 ก.พ. 2567
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
