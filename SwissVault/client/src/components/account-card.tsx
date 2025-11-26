import { type Account } from "@shared/schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatIBAN } from "@/lib/utils-format";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { AccountSparkline } from "./account-sparkline";

interface AccountCardProps {
  account: Account;
  onTransfer: (accountId: string) => void;
}

export function AccountCard({ account, onTransfer }: AccountCardProps) {
  return (
    <Card 
      className="group hover-elevate active-elevate-2 transition-all duration-200 bg-card/50 backdrop-blur-sm border-card-border overflow-visible"
      data-testid={`card-account-${account.id}`}
    >
      <CardHeader className="space-y-0 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              {account.type}
            </p>
            <p className="text-xs font-mono text-muted-foreground">
              {formatIBAN(account.iban)}
            </p>
            {account.type === "Savings Account" && (
              <div className="flex items-center gap-1 text-xs text-primary">
                <TrendingUp className="h-3 w-3" />
                <span>2.15% p.a.</span>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="text-3xl md:text-4xl font-bold tracking-tight text-foreground" data-testid={`text-balance-${account.id}`}>
            {formatCurrency(account.balance)}
          </div>
        </div>

        <AccountSparkline accountId={account.id} />

        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2"
          onClick={() => onTransfer(account.id)}
          data-testid={`button-transfer-${account.id}`}
        >
          Transfer
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
