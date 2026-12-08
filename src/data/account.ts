import type { Account } from "../types";
import { transactions } from "./transactions";
import { roundMoney } from "../utils/money";

/** Available balance shown on the account screen. Opening is derived so this stays equal to the ledger. */
export const displayedBalance = 450.02;

const movement = roundMoney(transactions.reduce((sum, item) => sum + item.amount, 0));

export const account: Account = {
  id: "go-account",
  name: "Go Account",
  holderName: "Alex Morgan",
  holderFirstName: "Alex",
  type: "Transaction",
  currency: "AUD",
  currencyName: "Australian dollar",
  displayIdentifier: "122-778 860127461",
  maskedIdentifier: "122-778 •••••7461",
  openingBalance: roundMoney(displayedBalance - movement),
};
