import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users } from "lucide-react";
import { Wallet } from "@/types";
import { cn } from "@/lib/utils";

interface WalletCardProps {
  wallet: Wallet;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

const benefitTypeLabels: Record<string, string> = {
  OPD: "ผู้ป่วยนอก",
  IPD: "ผู้ป่วยใน",
  DENTAL: "ทันตกรรม",
  ALL: "รวมทุกประเภท",
};

export function WalletCard({ wallet }: WalletCardProps) {
  const usedPercentage = (wallet.usedAmount / wallet.totalLimit) * 100;
  const reservedPercentage = (wallet.reservedAmount / wallet.totalLimit) * 100;
  const availablePercentage = (wallet.availableBalance / wallet.totalLimit) * 100;

  const isLow = availablePercentage < 20;
  const isMedium = availablePercentage >= 20 && availablePercentage < 50;

  return (
    <Card variant="elevated" className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">
              {benefitTypeLabels[wallet.benefitType]}
            </CardTitle>
            {wallet.walletType === "SHARED" && (
              <Badge variant="info" className="gap-1">
                <Users className="w-3 h-3" />
                ใช้ร่วมกัน
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            ปีกรมธรรม์ {wallet.policyYear}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Balance Display */}
        <div className="text-center py-4 bg-secondary/50 rounded-2xl">
          <p className="text-sm text-muted-foreground mb-1">วงเงินคงเหลือ</p>
          <p
            className={cn(
              "text-3xl font-bold tracking-tight",
              isLow && "text-destructive",
              isMedium && "text-warning",
              !isLow && !isMedium && "text-success"
            )}
          >
            ฿{formatCurrency(wallet.availableBalance)}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="relative h-3 rounded-full bg-secondary overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-muted-foreground/40 rounded-full"
              style={{ width: `${usedPercentage}%` }}
            />
            <div
              className="absolute inset-y-0 bg-warning/60 rounded-full"
              style={{ left: `${usedPercentage}%`, width: `${reservedPercentage}%` }}
            />
            <div
              className={cn(
                "absolute inset-y-0 rounded-full",
                isLow && "bg-destructive",
                isMedium && "bg-warning",
                !isLow && !isMedium && "bg-success"
              )}
              style={{
                left: `${usedPercentage + reservedPercentage}%`,
                width: `${availablePercentage}%`,
              }}
            />
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                ใช้แล้ว
              </span>
              {wallet.reservedAmount > 0 && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-warning/60" />
                  จองไว้
                </span>
              )}
              <span className="flex items-center gap-1">
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    isLow && "bg-destructive",
                    isMedium && "bg-warning",
                    !isLow && !isMedium && "bg-success"
                  )}
                />
                คงเหลือ
              </span>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t text-center">
          <div>
            <p className="text-xs text-muted-foreground">วงเงินทั้งหมด</p>
            <p className="text-sm font-semibold">฿{formatCurrency(wallet.totalLimit)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">ใช้ไปแล้ว</p>
            <p className="text-sm font-semibold">฿{formatCurrency(wallet.usedAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">จองไว้</p>
            <p className="text-sm font-semibold">฿{formatCurrency(wallet.reservedAmount)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
