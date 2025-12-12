import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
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
  Sparkles,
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
    color: "bg-primary/15 text-primary",
  },
  {
    icon: Wallet,
    title: "Family Shared Limit",
    description: "วงเงินใช้ร่วมกันในครอบครัว ดูแลทุกคนอย่างทั่วถึง",
    color: "bg-success/15 text-success",
  },
  {
    icon: Clock,
    title: "Real-time Processing",
    description: "ประมวลผลแบบเรียลไทม์ อัพเดทวงเงินทันที",
    color: "bg-warning/15 text-warning",
  },
  {
    icon: CheckCircle,
    title: "Audit Ready",
    description: "ระบบ Ledger ตรวจสอบได้ รองรับการ Audit ทางการเงิน",
    color: "bg-info/15 text-info",
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50 shadow-elevation-1">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-elevation-2">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">BenefitCare</h1>
              <p className="text-xs text-muted-foreground">Healthcare Benefits Management</p>
            </div>
          </div>
          <Button variant="tonal">
            เข้าสู่ระบบ
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="default" className="mb-6 gap-1.5 px-4 py-2">
            <Sparkles className="w-3.5 h-3.5" />
            Enterprise Healthcare Platform
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            ระบบบริหารจัดการสวัสดิการพยาบาล
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              แบบครบวงจร
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            เชื่อมโยงโรงพยาบาล, ผู้ดูแลระบบ, ฝ่ายบุคคล และพนักงาน
            <br />
            ด้วยเทคโนโลยี Real-time และความปลอดภัยระดับสูง
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {portals.map((portal) => (
            <Link key={portal.id} to={portal.href}>
              <Card
                variant="elevated"
                className="group h-full hover:shadow-elevation-4 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl ${portal.color} flex items-center justify-center shrink-0 shadow-elevation-2 group-hover:scale-105 transition-transform`}
                    >
                      <portal.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{portal.title}</h3>
                        <Badge variant="secondary" className="text-[10px]">
                          {portal.badge}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium text-primary mb-1">
                        {portal.titleTh}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {portal.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all mt-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary/30 py-16">
        <div className="container">
          <h3 className="text-2xl font-bold text-center mb-10">
            คุณสมบัติเด่นของระบบ
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature) => (
              <Card key={feature.title} variant="elevated" className="text-center">
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-4 mx-auto`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium">BenefitCare © 2024</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-success" />
                PDPA Compliant
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-primary" />
                ISO 27001
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-info" />
                Cloud Based
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
