import type { ReactNode } from "react";
import type { Account } from "../types";
import { formatBalance } from "../utils/money";
import { AccountDetailsPanel } from "./AccountDetailsPanel";
import { ChevronIcon, DotsIcon } from "./icons";

export function AccountSummary({
  account,
  balance,
  currentBalance,
  showCents,
  detailsOpen,
  roundUpsOn,
  payWithPoints,
  onToggleDetails,
  onScheduled,
  onToggleRoundUps,
  onTogglePoints,
  search,
  list,
}: {
  account: Account;
  balance: number;
  currentBalance: number;
  showCents: boolean;
  detailsOpen: boolean;
  roundUpsOn: boolean;
  payWithPoints: boolean;
  onToggleDetails: () => void;
  onScheduled: () => void;
  onToggleRoundUps: () => void;
  onTogglePoints: () => void;
  search: ReactNode;
  list: ReactNode;
}) {
  return (
    <>
      <div className="bg-brand px-5 pt-1 pb-5 text-center text-white">
        <div className="text-[34px] leading-none font-semibold tracking-tight">{formatBalance(balance, showCents)}</div>
        <div className="mt-2 text-[15px] leading-5 font-normal">
          {formatBalance(currentBalance, showCents)} Current balance
        </div>
      </div>
      <div className="bg-[#f2f2f4] pb-4">
        <div className="mx-3 mt-3 overflow-hidden rounded-2xl bg-white">
          <button
            type="button"
            className="flex min-h-[56px] w-full items-center gap-3 px-4 text-left"
            aria-expanded={detailsOpen}
            aria-controls="account-details"
            onClick={onToggleDetails}
          >
            <span className="text-[17px] font-semibold text-ink">Account</span>
            <span className="ml-auto flex items-center gap-3">
              <span className="text-[15px] text-[#6e6e73]">{account.displayIdentifier}</span>
              <DotsIcon />
            </span>
          </button>
          {detailsOpen && <AccountDetailsPanel account={account} />}
          <button
            type="button"
            onClick={onScheduled}
            className="flex min-h-[56px] w-full items-center justify-between border-t border-[#ededed] px-4 text-left"
          >
            <span className="text-[17px] text-ink">Scheduled activity</span>
            <ChevronIcon />
          </button>
          <button
            type="button"
            onClick={onToggleRoundUps}
            className="flex min-h-[56px] w-full items-center justify-between border-t border-[#ededed] px-4 text-left"
            aria-pressed={roundUpsOn}
          >
            <span className="text-[17px] text-ink">Round ups</span>
            <span className="flex items-center gap-3 text-[#6e6e73]">
              <span className="text-[17px]">{roundUpsOn ? "On" : "Off"}</span>
              <ChevronIcon />
            </span>
          </button>
        </div>
        <div className="mx-3 mt-3 flex min-h-[56px] items-center justify-between rounded-2xl bg-white px-4">
          <span className="text-[17px] text-ink">Pay with points</span>
          <Toggle pressed={payWithPoints} label="Pay with points" onClick={onTogglePoints} />
        </div>
        <div className="mx-3 mt-3 overflow-hidden rounded-2xl bg-white">{search}</div>
        {list}
      </div>
    </>
  );
}

function Toggle({ pressed, label, onClick }: { pressed: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={pressed}
      aria-label={label}
      onClick={onClick}
      className={`relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors ${pressed ? "bg-brand" : "bg-[#e5e5ea]"}`}
    >
      <span
        className={`absolute top-[2px] left-[2px] h-[27px] w-[27px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.18),0_0_1px_rgba(0,0,0,0.08)] transition-transform ${pressed ? "translate-x-5" : ""}`}
      />
    </button>
  );
}
