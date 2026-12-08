import type { Transaction } from "../types";
import { formatSignedAmount } from "../utils/money";
import { TransactionGlyph } from "./icons";

export function TransactionRow({
  transaction,
  showCents,
  onSelect,
}: {
  transaction: Transaction;
  showCents: boolean;
  onSelect: (transaction: Transaction) => void;
}) {
  const pending = transaction.status === "pending";
  return (
    <button
      type="button"
      onClick={() => onSelect(transaction)}
      className="flex w-full items-start gap-3 border-b border-[#ededed] px-4 py-3.5 text-left last:border-b-0 active:bg-[#fafafa]"
    >
      <span className="mt-0.5 shrink-0">
        <TransactionGlyph description={transaction.description} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] leading-5 font-semibold whitespace-pre-line text-ink">{transaction.description}</span>
        {transaction.secondary && (
          <span className="mt-0.5 block text-[13px] leading-[18px] whitespace-pre-line text-[#8e8e93]">{transaction.secondary}</span>
        )}
      </span>
      <span className="shrink-0 text-right">
        <span
          className={`block text-[15px] leading-5 font-semibold whitespace-nowrap tabular-nums ${transaction.amount > 0 ? "text-positive" : "text-ink"}`}
        >
          {formatSignedAmount(transaction.amount, showCents)}
        </span>
        {pending && <span className="mt-0.5 block text-[11px] leading-4 text-ink-soft">Pending</span>}
      </span>
    </button>
  );
}
