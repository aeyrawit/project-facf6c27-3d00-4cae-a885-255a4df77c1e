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
      <div className="space-y-4 animate-fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">HR Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              บริษัท ABC จำกัด (มหาชน) • วันที่ 15 ม.ค. 2567
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="fluent-secondary" className="gap-2">
              <Download className="w-4 h-4" />
              Export รายงาน
            </Button>
            <Button variant="fluent" className="gap-2">
              <UserPlus className="w-4 h-4" />
              เพิ่มพนักงาน
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Usage by Department */}
          <Card variant="fluent" className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  การใช้สิทธิ์ตามแผนก
                </CardTitle>
                <Button variant="ghost" size="sm">
                  ดูรายละเอียด
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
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
                      <span className="font-medium">{item.dept}</span>
                      <span className="text-muted-foreground">
                        ({item.employees} คน)
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">{item.usage}%</span>
                      <span className="font-medium w-20 text-right">{item.amount}</span>
                    </div>
                  </div>
                  <Progress value={item.usage} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Right Sidebar */}
          <div className="space-y-4">
            {/* Recent Activity */}
            <Card variant="fluent">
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
                    color: "text-success",
                  },
                  {
                    action: "ลาออก",
                    name: "ชาย มั่นคง",
                    time: "2 ชม.ที่แล้ว",
                    icon: UserMinus,
                    color: "text-destructive",
                  },
                  {
                    action: "อนุมัติเอกสารครอบครัว",
                    name: "วิภา แสงทอง",
                    time: "5 ชม.ที่แล้ว",
                    icon: FileText,
                    color: "text-primary",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-2 rounded-md hover:bg-muted/50"
                  >
                    <div className={`p-1.5 rounded-md bg-muted ${item.color}`}>
                      <item.icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.action}</p>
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
            <Card variant="fluent">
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
                      <span className={`w-2 h-2 rounded-full ${item.color}`} />
                      <span className="text-sm">{item.disease}</span>
                    </div>
                    <Badge variant="secondary">{item.count} ครั้ง</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card variant="fluent">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  กำหนดการ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-md bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium">ต่อสัญญาประกันกลุ่ม</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    หมดอายุ: 31 มี.ค. 2567
                  </p>
                </div>
                <div className="p-3 rounded-md bg-warning/5 border border-warning/20">
                  <p className="text-sm font-medium">ตรวจสุขภาพประจำปี</p>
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
