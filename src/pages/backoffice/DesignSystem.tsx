import { PortalLayout } from "@/components/layout/PortalLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle, Check, Info, AlertTriangle, X, Copy,
  Search, Plus, Trash2, Edit, Download, Upload, Settings,
  ChevronRight, Bell, User, Heart, Star,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function DesignSystem() {
  const [sliderValue, setSliderValue] = useState([50]);
  const { toast } = useToast();

  const colorTokens = [
    { name: "Primary", var: "primary", class: "bg-primary" },
    { name: "Secondary", var: "secondary", class: "bg-secondary" },
    { name: "Accent", var: "accent", class: "bg-accent" },
    { name: "Destructive", var: "destructive", class: "bg-destructive" },
    { name: "Muted", var: "muted", class: "bg-muted" },
    { name: "Success", var: "success", class: "bg-success" },
    { name: "Warning", var: "warning", class: "bg-warning" },
    { name: "Info", var: "info", class: "bg-info" },
  ];

  const portalColors = [
    { name: "Hospital", class: "bg-hospital" },
    { name: "Back Office", class: "bg-backoffice" },
    { name: "HR", class: "bg-hr" },
    { name: "Employee", class: "bg-employee" },
  ];

  return (
    <PortalLayout portalType="backoffice">
      <div className="space-y-8 max-w-6xl">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Design System</h1>
          <p className="text-sm text-muted-foreground mt-1">
            คู่มืออ้างอิง Component และ Token ทั้งหมดของระบบ BenefitCare
          </p>
        </div>

        {/* ===== COLORS ===== */}
        <Section title="สี (Color Tokens)">
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Semantic Colors</h4>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {colorTokens.map((c) => (
                <div key={c.name} className="text-center space-y-1.5">
                  <div className={`${c.class} w-full h-12 rounded-md border border-border`} />
                  <p className="text-xs font-medium text-foreground">{c.name}</p>
                  <p className="text-[10px] text-muted-foreground">--{c.var}</p>
                </div>
              ))}
            </div>

            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-6">Portal Colors</h4>
            <div className="grid grid-cols-4 gap-3 max-w-md">
              {portalColors.map((c) => (
                <div key={c.name} className="text-center space-y-1.5">
                  <div className={`${c.class} w-full h-12 rounded-md`} />
                  <p className="text-xs font-medium text-foreground">{c.name}</p>
                </div>
              ))}
            </div>

            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-6">Surface Colors</h4>
            <div className="grid grid-cols-5 gap-3 max-w-xl">
              {[
                { name: "Background", class: "bg-background" },
                { name: "Card", class: "bg-card" },
                { name: "Popover", class: "bg-popover" },
                { name: "Muted", class: "bg-muted" },
                { name: "Border", class: "bg-border" },
              ].map((c) => (
                <div key={c.name} className="text-center space-y-1.5">
                  <div className={`${c.class} w-full h-12 rounded-md border border-border`} />
                  <p className="text-xs font-medium text-foreground">{c.name}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* ===== TYPOGRAPHY ===== */}
        <Section title="ตัวอักษร (Typography)">
          <div className="space-y-3">
            <p className="text-3xl font-bold text-foreground">Heading 1 — หัวข้อหลัก (30px Bold)</p>
            <p className="text-2xl font-semibold text-foreground">Heading 2 — หัวข้อรอง (24px Semibold)</p>
            <p className="text-xl font-semibold text-foreground">Heading 3 — หัวข้อย่อย (20px Semibold)</p>
            <p className="text-lg font-medium text-foreground">Heading 4 — หัวข้อเล็ก (18px Medium)</p>
            <Separator />
            <p className="text-base text-foreground">Body — เนื้อหาปกติ (16px Regular)</p>
            <p className="text-sm text-foreground">Body Small — เนื้อหาเล็ก (14px Regular)</p>
            <p className="text-xs text-muted-foreground">Caption — คำอธิบาย (12px Muted)</p>
            <p className="text-[10px] text-muted-foreground">Overline — ป้ายกำกับ (10px Uppercase)</p>
          </div>
        </Section>

        {/* ===== BUTTONS ===== */}
        <Section title="ปุ่ม (Buttons)">
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Variants</h4>
            <div className="flex flex-wrap gap-2 items-center">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </div>

            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sizes</h4>
            <div className="flex flex-wrap gap-2 items-center">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon"><Plus className="w-4 h-4" /></Button>
            </div>

            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">With Icons</h4>
            <div className="flex flex-wrap gap-2 items-center">
              <Button><Plus className="w-4 h-4 mr-1.5" />เพิ่มใหม่</Button>
              <Button variant="outline"><Search className="w-4 h-4 mr-1.5" />ค้นหา</Button>
              <Button variant="destructive"><Trash2 className="w-4 h-4 mr-1.5" />ลบ</Button>
              <Button variant="secondary"><Download className="w-4 h-4 mr-1.5" />ดาวน์โหลด</Button>
              <Button variant="ghost"><Settings className="w-4 h-4 mr-1.5" />ตั้งค่า</Button>
            </div>

            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">States</h4>
            <div className="flex flex-wrap gap-2 items-center">
              <Button disabled>Disabled</Button>
              <Button className="opacity-80">Loading...</Button>
            </div>
          </div>
        </Section>

        {/* ===== BADGES ===== */}
        <Section title="ป้ายสถานะ (Badges)">
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">สำเร็จ</Badge>
            <Badge variant="warning">รอดำเนินการ</Badge>
            <Badge variant="info">ข้อมูล</Badge>
            <Badge variant="pending">รออนุมัติ</Badge>
            <Badge variant="approved">อนุมัติแล้ว</Badge>
            <Badge variant="rejected">ปฏิเสธ</Badge>
          </div>
        </Section>

        {/* ===== FORM INPUTS ===== */}
        <Section title="ฟอร์ม (Form Inputs)">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            <div className="space-y-2">
              <Label htmlFor="text-input">Input ปกติ</Label>
              <Input id="text-input" placeholder="กรอกข้อมูล..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="search-input">Input ค้นหา</Label>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                <Input id="search-input" placeholder="ค้นหา..." className="pl-8" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="disabled-input">Input Disabled</Label>
              <Input id="disabled-input" placeholder="ไม่สามารถแก้ไข" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="textarea">Textarea</Label>
              <Textarea id="textarea" placeholder="กรอกรายละเอียด..." />
            </div>
            <div className="space-y-2">
              <Label>Select</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="เลือกรายการ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">ตัวเลือกที่ 1</SelectItem>
                  <SelectItem value="2">ตัวเลือกที่ 2</SelectItem>
                  <SelectItem value="3">ตัวเลือกที่ 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <Label>Checkbox</Label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="c1" defaultChecked />
                  <Label htmlFor="c1" className="font-normal">เลือกแล้ว</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="c2" />
                  <Label htmlFor="c2" className="font-normal">ยังไม่เลือก</Label>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <Label>Radio Group</Label>
              <RadioGroup defaultValue="a">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="a" id="r1" />
                  <Label htmlFor="r1" className="font-normal">ตัวเลือก A</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="b" id="r2" />
                  <Label htmlFor="r2" className="font-normal">ตัวเลือก B</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <Label>Switch</Label>
              <div className="flex items-center gap-2">
                <Switch id="sw1" defaultChecked />
                <Label htmlFor="sw1" className="font-normal">เปิดใช้งาน</Label>
              </div>
            </div>
          </div>
        </Section>

        {/* ===== CARDS ===== */}
        <Section title="การ์ด (Cards)">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">การ์ดพื้นฐาน</CardTitle>
                <CardDescription>คำอธิบายการ์ด</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">เนื้อหาภายในการ์ดแสดงข้อมูลทั่วไป</p>
              </CardContent>
            </Card>
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base text-primary">การ์ดเน้น</CardTitle>
                <CardDescription>Highlighted Card</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-foreground">฿125,000</p>
                <p className="text-xs text-muted-foreground">วงเงินคงเหลือ</p>
              </CardContent>
            </Card>
            <Card className="border-success/20 bg-success/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base text-success">สถานะสำเร็จ</CardTitle>
                <CardDescription>Success State</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span className="text-sm text-foreground">ดำเนินการเรียบร้อย</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* ===== TABLE ===== */}
        <Section title="ตาราง (Table)">
          <div className="border border-border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">ลำดับ</TableHead>
                  <TableHead>ชื่อ-สกุล</TableHead>
                  <TableHead>เลขบัตรประชาชน</TableHead>
                  <TableHead>สถานะ</TableHead>
                  <TableHead className="text-right">วงเงินคงเหลือ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: 1, name: "สมชาย ใจดี", nid: "1-2345-67890-12-3", status: "approved", amount: "฿125,000" },
                  { id: 2, name: "สมหญิง ใจดี", nid: "1-2345-67890-12-4", status: "pending", amount: "฿85,000" },
                  { id: 3, name: "น้องรัก ใจดี", nid: "1-2345-67890-12-5", status: "rejected", amount: "฿50,000" },
                ].map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">{row.id}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell className="font-mono text-xs">{row.nid}</TableCell>
                    <TableCell>
                      <Badge variant={row.status as any}>{row.status === "approved" ? "อนุมัติ" : row.status === "pending" ? "รอดำเนินการ" : "ปฏิเสธ"}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">{row.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>

        {/* ===== ALERTS ===== */}
        <Section title="การแจ้งเตือน (Alerts)">
          <div className="space-y-3 max-w-2xl">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>ข้อมูลทั่วไป</AlertTitle>
              <AlertDescription>นี่คือการแจ้งเตือนแบบ Default สำหรับข้อมูลทั่วไป</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>ข้อผิดพลาด</AlertTitle>
              <AlertDescription>เกิดข้อผิดพลาดในการดำเนินการ กรุณาลองใหม่อีกครั้ง</AlertDescription>
            </Alert>
            <Alert className="border-success/50 bg-success/5 text-success [&>svg]:text-success">
              <Check className="h-4 w-4" />
              <AlertTitle>สำเร็จ</AlertTitle>
              <AlertDescription className="text-success/80">บันทึกข้อมูลเรียบร้อยแล้ว</AlertDescription>
            </Alert>
            <Alert className="border-warning/50 bg-warning/5 text-warning [&>svg]:text-warning">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>คำเตือน</AlertTitle>
              <AlertDescription className="text-warning/80">วงเงินเหลือน้อยกว่า 20% กรุณาตรวจสอบ</AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* ===== PROGRESS & SLIDER ===== */}
        <Section title="แถบความคืบหน้า (Progress & Slider)">
          <div className="space-y-4 max-w-md">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>วงเงินที่ใช้ไป</span>
                <span>75%</span>
              </div>
              <Progress value={75} />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>ดำเนินการ</span>
                <span>30%</span>
              </div>
              <Progress value={30} />
            </div>
            <Separator />
            <div className="space-y-1.5">
              <Label>Slider: {sliderValue[0]}%</Label>
              <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
            </div>
          </div>
        </Section>

        {/* ===== AVATAR ===== */}
        <Section title="อวาตาร์ (Avatars)">
          <div className="flex gap-3 items-center">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">สช</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>สห</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12">
              <AvatarFallback className="text-lg">นร</AvatarFallback>
            </Avatar>
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl bg-primary text-primary-foreground">AD</AvatarFallback>
            </Avatar>
          </div>
        </Section>

        {/* ===== TABS ===== */}
        <Section title="แท็บ (Tabs)">
          <Tabs defaultValue="tab1" className="max-w-lg">
            <TabsList>
              <TabsTrigger value="tab1">ข้อมูลทั่วไป</TabsTrigger>
              <TabsTrigger value="tab2">วงเงิน</TabsTrigger>
              <TabsTrigger value="tab3">ประวัติ</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1" className="mt-3">
              <p className="text-sm text-muted-foreground">เนื้อหาแท็บที่ 1 — ข้อมูลทั่วไปของสมาชิก</p>
            </TabsContent>
            <TabsContent value="tab2" className="mt-3">
              <p className="text-sm text-muted-foreground">เนื้อหาแท็บที่ 2 — รายละเอียดวงเงินคงเหลือ</p>
            </TabsContent>
            <TabsContent value="tab3" className="mt-3">
              <p className="text-sm text-muted-foreground">เนื้อหาแท็บที่ 3 — ประวัติการใช้สิทธิ์</p>
            </TabsContent>
          </Tabs>
        </Section>

        {/* ===== ACCORDION ===== */}
        <Section title="หีบเพลง (Accordion)">
          <Accordion type="single" collapsible className="max-w-lg">
            <AccordionItem value="a1">
              <AccordionTrigger>สิทธิ์ OPD คืออะไร?</AccordionTrigger>
              <AccordionContent>
                สิทธิ์ผู้ป่วยนอก (OPD) ครอบคลุมค่ารักษาพยาบาลแบบไม่ต้องนอนพักรักษาตัวในโรงพยาบาล
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="a2">
              <AccordionTrigger>วงเงินครอบครัวใช้ร่วมกันได้หรือไม่?</AccordionTrigger>
              <AccordionContent>
                ได้ ระบบรองรับ Family Shared Limit ที่สามารถแชร์วงเงินระหว่างสมาชิกในครอบครัวได้
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="a3">
              <AccordionTrigger>การ Pre-auth ใช้เวลานานเท่าไร?</AccordionTrigger>
              <AccordionContent>
                โดยปกติใช้เวลาพิจารณา 2-4 ชั่วโมงในเวลาทำการ
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Section>

        {/* ===== DIALOG ===== */}
        <Section title="ไดอะล็อก (Dialog)">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">เปิด Dialog ตัวอย่าง</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>ยืนยันการดำเนินการ</DialogTitle>
                <DialogDescription>คุณต้องการบันทึกข้อมูลนี้หรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline">ยกเลิก</Button>
                <Button>ยืนยัน</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Section>

        {/* ===== TOAST ===== */}
        <Section title="Toast Notification">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => toast({ title: "บันทึกสำเร็จ", description: "ข้อมูลถูกบันทึกเรียบร้อยแล้ว" })}
            >
              Toast ปกติ
            </Button>
            <Button
              variant="outline"
              onClick={() => toast({ title: "เกิดข้อผิดพลาด", description: "ไม่สามารถดำเนินการได้", variant: "destructive" })}
            >
              Toast Error
            </Button>
          </div>
        </Section>

        {/* ===== SKELETON ===== */}
        <Section title="Skeleton Loading">
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-20 w-full" />
            <div className="flex gap-2">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        </Section>

        {/* ===== TOOLTIP ===== */}
        <Section title="Tooltip">
          <div className="flex gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon"><Info className="w-4 h-4" /></Button>
              </TooltipTrigger>
              <TooltipContent>ข้อมูลเพิ่มเติม</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon"><Bell className="w-4 h-4" /></Button>
              </TooltipTrigger>
              <TooltipContent>การแจ้งเตือน</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon"><Settings className="w-4 h-4" /></Button>
              </TooltipTrigger>
              <TooltipContent>ตั้งค่า</TooltipContent>
            </Tooltip>
          </div>
        </Section>

        {/* ===== SPACING & RADIUS ===== */}
        <Section title="ขอบมน (Border Radius)">
          <div className="flex gap-4 items-end">
            {[
              { label: "none", cls: "rounded-none" },
              { label: "sm", cls: "rounded-sm" },
              { label: "md (default)", cls: "rounded-md" },
              { label: "lg", cls: "rounded-lg" },
              { label: "xl", cls: "rounded-xl" },
              { label: "full", cls: "rounded-full" },
            ].map((r) => (
              <div key={r.label} className="text-center space-y-1.5">
                <div className={`w-16 h-16 bg-primary/20 border-2 border-primary ${r.cls}`} />
                <p className="text-[10px] text-muted-foreground">{r.label}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ===== ICONS ===== */}
        <Section title="ไอคอน (Icons — Lucide)">
          <div className="flex flex-wrap gap-3">
            {[
              { Icon: Search, name: "Search" },
              { Icon: Plus, name: "Plus" },
              { Icon: Edit, name: "Edit" },
              { Icon: Trash2, name: "Trash" },
              { Icon: Download, name: "Download" },
              { Icon: Upload, name: "Upload" },
              { Icon: Settings, name: "Settings" },
              { Icon: Bell, name: "Bell" },
              { Icon: User, name: "User" },
              { Icon: Heart, name: "Heart" },
              { Icon: Star, name: "Star" },
              { Icon: Check, name: "Check" },
              { Icon: X, name: "X" },
              { Icon: Copy, name: "Copy" },
              { Icon: ChevronRight, name: "Chevron" },
              { Icon: AlertCircle, name: "Alert" },
              { Icon: Info, name: "Info" },
              { Icon: AlertTriangle, name: "Warning" },
            ].map(({ Icon, name }) => (
              <div key={name} className="flex flex-col items-center gap-1 w-14">
                <div className="w-10 h-10 rounded-md border border-border flex items-center justify-center">
                  <Icon className="w-4 h-4 text-foreground" />
                </div>
                <span className="text-[10px] text-muted-foreground">{name}</span>
              </div>
            ))}
          </div>
        </Section>

      </div>
    </PortalLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground mb-3 pb-2 border-b border-border">{title}</h2>
      {children}
    </section>
  );
}
