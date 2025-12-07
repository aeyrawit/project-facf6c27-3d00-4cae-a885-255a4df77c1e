import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Briefcase,
  Users,
  Smartphone,
  ArrowRight,
  Shield,
  Wallet,
  Clock,
  CheckCircle,
} from "lucide-react";

const portals = [
  {
    id: "hospital",
    title: "Hospital Portal",
    titleTh: "สำหรับโรงพยาบาล",
    description: "ตรวจสอบสิทธิ์ผู้ป่วย, ส่ง Pre-auth และเคลม",
    icon: Building2,
    href: "/hospital",
    color: "bg-hospital",
    badge: "Web Portal",
  },
  {
    id: "backoffice",
    title: "Back Office",
    titleTh: "สำหรับผู้ดูแลระบบ",
    description: "พิจารณาเคลม, ตั้งค่าแผน และจัดการระบบ",
    icon: Briefcase,
    href: "/backoffice",
    color: "bg-backoffice",
    badge: "Admin Console",
  },
  {
    id: "hr",
    title: "HR Portal",
    titleTh: "สำหรับฝ่ายบุคคล",
    description: "จัดการพนักงาน, ดูรายงานการใช้สิทธิ์",
    icon: Users,
    href: "/hr",
    color: "bg-hr",
    badge: "Corporate",
  },
  {
    id: "employee",
    title: "Employee App",
    titleTh: "สำหรับพนักงาน",
    description: "บัตรสุขภาพดิจิทัล, ตรวจสอบวงเงิน, เบิกค่ารักษา",
    icon: Smartphone,
    href: "/employee",
    color: "bg-employee",
    badge: "PWA",
  },
];

const features = [
  {
    icon: Shield,
    title: "Flexible Benefit",
    description: "รองรับแผนประกันที่ยืดหยุ่น ปรับแต่งได้ตามความต้องการ",
  },
  {
    icon: Wallet,
    title: "Family Shared Limit",
    description: "วงเงินใช้ร่วมกันในครอบครัว ดูแลทุกคนอย่างทั่วถึง",
  },
  {
    icon: Clock,
    title: "Real-time Processing",
    description: "ประมวลผลแบบเรียลไทม์ อัพเดทวงเงินทันที",
  },
  {
    icon: CheckCircle,
    title: "Audit Ready",
    description: "ระบบ Ledger ตรวจสอบได้ รองรับการ Audit ทางการเงิน",
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-lg leading-none">BenefitCare</h1>
              <p className="text-xs text-muted-foreground">Healthcare Benefits Management</p>
            </div>
          </div>
          <Button variant="fluent-outline" size="sm">
            เข้าสู่ระบบ
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="secondary" className="mb-4">
            Enterprise Healthcare Platform
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            ระบบบริหารจัดการสวัสดิการพยาบาล
            <br />
            <span className="text-primary">แบบครบวงจร</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            เชื่อมโยงโรงพยาบาล, ผู้ดูแลระบบ, ฝ่ายบุคคล และพนักงาน
            <br />
            ด้วยเทคโนโลยี Real-time และความปลอดภัยระดับสูง
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {portals.map((portal) => (
            <Link key={portal.id} to={portal.href}>
              <Card
                variant="fluent"
                className="group hover:shadow-fluent-lg transition-all duration-200 h-full"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-md ${portal.color} flex items-center justify-center shrink-0`}
                    >
                      <portal.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{portal.title}</h3>
                        <Badge variant="secondary" className="text-[10px]">
                          {portal.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {portal.titleTh}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {portal.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-12 border-t">
        <h3 className="text-xl font-semibold text-center mb-8">
          คุณสมบัติเด่นของระบบ
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Card key={feature.title} variant="fluent">
              <CardContent className="p-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-medium mb-1">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>BenefitCare © 2024</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>PDPA Compliant</span>
              <span>•</span>
              <span>ISO 27001</span>
              <span>•</span>
              <span>Cloud Based</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
