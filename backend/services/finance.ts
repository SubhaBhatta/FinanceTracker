import { supabase } from "../supabase/supabaseClient";

export type TransactionType = "income" | "expense";
export type BillStatus = "upcoming" | "paid";

export interface FinanceTransaction {
  id: string;
  user_id: string;
  title: string;
  category: string;
  amount: number;
  type: TransactionType;
  transaction_date: string;
  note: string | null;
  created_at: string;
}

export interface Budget {
  id: string;
  user_id: string;
  category: string;
  limit_amount: number;
  period: string;
  created_at: string;
}

export interface Bill {
  id: string;
  user_id: string;
  company: string;
  amount: number;
  due_date: string;
  status: BillStatus;
  created_at: string;
}

export interface FinanceSnapshot {
  transactions: FinanceTransaction[];
  budgets: Budget[];
  bills: Bill[];
}

const normalizeTransaction = (transaction: FinanceTransaction): FinanceTransaction => ({
  ...transaction,
  amount: Number(transaction.amount),
});

const normalizeBudget = (budget: Budget): Budget => ({
  ...budget,
  limit_amount: Number(budget.limit_amount),
});

const normalizeBill = (bill: Bill): Bill => ({
  ...bill,
  amount: Number(bill.amount),
});

export type TransactionInput = Omit<
  FinanceTransaction,
  "id" | "user_id" | "created_at"
>;

export type BudgetInput = Omit<Budget, "id" | "user_id" | "created_at">;
export type BillInput = Omit<Bill, "id" | "user_id" | "created_at">;

const withUser = <T extends object>(userId: string, payload: T) => ({
  ...payload,
  user_id: userId,
});

export async function getFinanceSnapshot(userId: string): Promise<FinanceSnapshot> {
  const [transactions, budgets, bills] = await Promise.all([
    supabase
      .from("transactions")
      .select("*")
      .eq("user_id", userId)
      .order("transaction_date", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("budgets")
      .select("*")
      .eq("user_id", userId)
      .order("category", { ascending: true }),
    supabase
      .from("bills")
      .select("*")
      .eq("user_id", userId)
      .order("due_date", { ascending: true }),
  ]);

  const error = transactions.error || budgets.error || bills.error;

  if (error) {
    throw error;
  }

  return {
    transactions: ((transactions.data ?? []) as FinanceTransaction[]).map(
      normalizeTransaction
    ),
    budgets: ((budgets.data ?? []) as Budget[]).map(normalizeBudget),
    bills: ((bills.data ?? []) as Bill[]).map(normalizeBill),
  };
}

export async function addTransaction(userId: string, payload: TransactionInput) {
  const { data, error } = await supabase
    .from("transactions")
    .insert(withUser(userId, payload))
    .select()
    .single();

  if (error) throw error;
  return data as FinanceTransaction;
}

export async function deleteTransaction(id: string) {
  const { error } = await supabase.from("transactions").delete().eq("id", id);
  if (error) throw error;
}

export async function addBudget(userId: string, payload: BudgetInput) {
  const { data, error } = await supabase
    .from("budgets")
    .upsert(withUser(userId, payload), { onConflict: "user_id,category,period" })
    .select()
    .single();

  if (error) throw error;
  return data as Budget;
}

export async function deleteBudget(id: string) {
  const { error } = await supabase.from("budgets").delete().eq("id", id);
  if (error) throw error;
}

export async function addBill(userId: string, payload: BillInput) {
  const { data, error } = await supabase
    .from("bills")
    .insert(withUser(userId, payload))
    .select()
    .single();

  if (error) throw error;
  return data as Bill;
}

export async function updateBillStatus(id: string, status: BillStatus) {
  const { data, error } = await supabase
    .from("bills")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Bill;
}

export async function deleteBill(id: string) {
  const { error } = await supabase.from("bills").delete().eq("id", id);
  if (error) throw error;
}
