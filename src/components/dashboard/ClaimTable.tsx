import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Clock, MoreHorizontal } from "lucide-react";
import { Claim, ClaimStatus } from "@/types";
import { cn } from "@/lib/utils";

interface ClaimTableProps {
  claims: Claim[];
  title?: string;
  showSLA?: boolean;
}

const statusConfig: Record<ClaimStatus, { label: string; variant: "pending" | "approved" | "rejected" | "info" | "warning" }> = {
  PRE_AUTH_PENDING: { label: "รออนุมัติ", variant: "pending" },
  PRE_AUTH_APPROVED: { label: "อนุมัติ Pre-auth", variant: "approved" },
  PRE_AUTH_REJECTED: { label: "ปฏิเสธ Pre-auth", variant: "rejected" },
  CLAIM_SUBMITTED: { label: "ส่งเคลมแล้ว", variant: "info" },
  REQ_DOCS: { label: "ขอเอกสารเพิ่ม", variant: "warning" },
  APPROVED: { label: "อนุมัติ", variant: "approved" },
  REJECTED: { label: "ปฏิเสธ", variant: "rejected" },
  PAYMENT_PROCESSING: { label: "รอโอนเงิน", variant: "info" },
  PAID: { label: "จ่ายแล้ว", variant: "approved" },
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("th-TH", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
}

function getSLAStatus(deadline?: string): { text: string; isUrgent: boolean } | null {
  if (!deadline) return null;
  
  const now = new Date();
  const sla = new Date(deadline);
  const diff = sla.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  
  if (hours < 0) {
    return { text: "เกิน SLA", isUrgent: true };
  }
  if (hours < 4) {
    return { text: `${hours} ชม.`, isUrgent: true };
  }
  return { text: `${hours} ชม.`, isUrgent: false };
}

export function ClaimTable({ claims, title = "เคลมล่าสุด", showSLA = false }: ClaimTableProps) {
  return (
    <Card variant="fluent">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{title}</CardTitle>
          <Button variant="ghost" size="sm" className="text-primary">
            ดูทั้งหมด
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table className="compact-table">
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">เลขเคลม</TableHead>
              <TableHead>ผู้เอาประกัน</TableHead>
              <TableHead>โรงพยาบาล</TableHead>
              <TableHead>ประเภท</TableHead>
              <TableHead className="text-right">ยอดขอเบิก</TableHead>
              <TableHead className="text-center">สถานะ</TableHead>
              {showSLA && <TableHead className="text-center">SLA</TableHead>}
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {claims.map((claim) => {
              const status = statusConfig[claim.status];
              const sla = showSLA ? getSLAStatus(claim.slaDeadline) : null;
              
              return (
                <TableRow key={claim.id} className="hover:bg-muted/50">
                  <TableCell className="font-mono text-xs">
                    {claim.claimNumber}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{claim.memberName}</span>
                      <span className="text-xs text-muted-foreground">{claim.diagnosis}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{claim.hospitalName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">
                      {claim.claimType}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(claim.requestedAmount)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </TableCell>
                  {showSLA && (
                    <TableCell className="text-center">
                      {sla && (
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 text-xs",
                            sla.isUrgent ? "text-destructive" : "text-muted-foreground"
                          )}
                        >
                          <Clock className="w-3 h-3" />
                          {sla.text}
                        </span>
                      )}
                    </TableCell>
                  )}
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon-sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
