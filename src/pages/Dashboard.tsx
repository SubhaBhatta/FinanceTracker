import { useEffect, useMemo, useState } from "react";
import type React from "react";
import { useNavigate, Link } from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from "../../backend/supabase/supabaseClient";
import {
  addBill,
  addBudget,
  addTransaction,
  deleteBill,
  deleteBudget,
  deleteTransaction,
  getFinanceSnapshot,
  updateBillStatus,
  type Bill,
  type FinanceSnapshot,
  type FinanceTransaction,
  type TransactionType,
} from "../../backend/services/finance";
import Analytics from "../components/Analytics";
import BudgetCard from "../components/BudgetCard";
import UpcomingBills from "../components/UpcomingBills";

import {
  LogOut,
  Plus,
  Search,
  Trash2,
  Sparkles,
} from "lucide-react";


const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const today = new Date().toISOString().slice(0, 10);
const currentPeriod = today.slice(0, 7);

const initialSnapshot: FinanceSnapshot = {
  transactions: [],
  budgets: [],
  bills: [],
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/45">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition duration-200 focus:border-white/30 focus:bg-white/[0.04]";

export default function Dashboard() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const [user, setUser] = useState<User | null>(null);
  const [snapshot, setSnapshot] = useState<FinanceSnapshot>(initialSnapshot);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    isSupabaseConfigured ? null : supabaseConfigError
  );
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const [transactionForm, setTransactionForm] = useState({
    title: "",
    category: "",
    amount: "",
    type: "expense" as TransactionType,
    transaction_date: today,
    note: "",
  });

  const [budgetForm, setBudgetForm] = useState({
    category: "",
    limit_amount: "",
    period: currentPeriod,
  });

  const [billForm, setBillForm] = useState({
    company: "",
    amount: "",
    due_date: today,
    status: "upcoming" as const,
  });

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    let isMounted = true;

    async function loadDashboard() {
      const { data, error } = await supabase.auth.getUser();

      if (!isMounted) return;

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        navigate("/login", { replace: true });
        return;
      }

      setUser(data.user);

      try {
        const financeSnapshot = await getFinanceSnapshot(data.user.id);
        if (!isMounted) return;
        setSnapshot(financeSnapshot);
      } catch (error) {
        if (!isMounted) return;
        setErrorMsg(
          error instanceof Error
            ? error.message
            : "Could not load your finance data. Check the Supabase schema."
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const displayName = useMemo(() => {
    return (
      user?.user_metadata.full_name ||
      user?.user_metadata.name ||
      user?.email ||
      "there"
    );
  }, [user]);

  const avatarSrc =
    user?.user_metadata.avatar_url || user?.user_metadata.picture || null;

  const totals = useMemo(() => {
    const income = snapshot.transactions
      .filter((transaction) => transaction.type === "income")
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    const expenses = snapshot.transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    const upcomingBills = snapshot.bills
      .filter((bill) => bill.status === "upcoming")
      .reduce((sum, bill) => sum + bill.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
      upcomingBills,
    };
  }, [snapshot.bills, snapshot.transactions]);

  const summaryCards = [
    { label: "Treasury Balance", value: currency.format(totals.balance), isPrimary: true },
    { label: "Monthly Income", value: currency.format(totals.income), isPrimary: false },
    { label: "Monthly Expenses", value: currency.format(totals.expenses), isPrimary: false },
    { label: "Upcoming Bills", value: currency.format(totals.upcomingBills), isPrimary: false },
  ];

  const filteredTransactions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return snapshot.transactions;

    return snapshot.transactions.filter((transaction) =>
      [transaction.title, transaction.category, transaction.note ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query, snapshot.transactions]);

  const refreshSnapshot = async (userId = user?.id) => {
    if (!userId) return;
    const financeSnapshot = await getFinanceSnapshot(userId);
    setSnapshot(financeSnapshot);
  };

  const runMutation = async (action: () => Promise<void>, message: string) => {
    setSaving(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      await action();
      setSuccessMsg(message);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddTransaction = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    runMutation(async () => {
      await addTransaction(user.id, {
        title: transactionForm.title.trim(),
        category: transactionForm.category.trim(),
        amount: Number(transactionForm.amount),
        type: transactionForm.type,
        transaction_date: transactionForm.transaction_date,
        note: transactionForm.note.trim() || null,
      });
      setTransactionForm({
        title: "",
        category: "",
        amount: "",
        type: "expense",
        transaction_date: today,
        note: "",
      });
      await refreshSnapshot(user.id);
    }, "Transaction saved.");
  };

  const handleAddBudget = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    runMutation(async () => {
      await addBudget(user.id, {
        category: budgetForm.category.trim(),
        limit_amount: Number(budgetForm.limit_amount),
        period: budgetForm.period,
      });
      setBudgetForm({ category: "", limit_amount: "", period: currentPeriod });
      await refreshSnapshot(user.id);
    }, "Budget saved.");
  };

  const handleAddBill = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    runMutation(async () => {
      await addBill(user.id, {
        company: billForm.company.trim(),
        amount: Number(billForm.amount),
        due_date: billForm.due_date,
        status: billForm.status,
      });
      setBillForm({ company: "", amount: "", due_date: today, status: "upcoming" });
      await refreshSnapshot(user.id);
    }, "Bill saved.");
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    navigate("/", { replace: true });
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#030304] px-4 text-white">
        <p className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md px-6 py-5 text-sm font-semibold shadow-[0_24px_50px_rgba(0,0,0,0.8)]">
          Syncing with treasury database...
        </p>
      </main>
    );
  }

  if (errorMsg && !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#030304] px-4 text-white">
        <section className="w-full max-w-md rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-[0_24px_50px_rgba(0,0,0,0.8)]">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Dashboard unavailable
          </h1>
          <p className="mt-3 text-sm leading-6 text-white/50">{errorMsg}</p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-6 w-full rounded-lg bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90"
          >
            Back to login
          </button>
        </section>
      </main>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030304] text-white">
      {/* Background Grids & Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-[0.02] grayscale"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-emerald-500/3 blur-[100px]" />
      </div>

      {/* Modern Horizontal Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/45 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            
            {/* Logo Left */}
            <Link
              className="group flex items-center gap-3 focus:outline-none"
              to="/"
              aria-label="Spendee home"
            >
              <span className="grid h-8 w-8 place-items-center rounded-sm border border-white/20 bg-white text-[11px] font-black tracking-tight text-black shadow-[0_0_32px_rgba(255,255,255,0.18)]">
                S
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.32em] text-white/90 transition group-hover:text-white">
                Spendee
              </span>
            </Link>

            {/* Actions Right */}
            <div className="flex items-center gap-4">
              
              {/* Responsive Search Input */}
              <label className="relative hidden md:block">
                <span className="sr-only">Search transactions</span>
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                  aria-hidden="true"
                />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-64 rounded-lg border border-white/5 bg-white/[0.02] py-1.5 pl-9 pr-4 text-xs text-white placeholder-white/30 outline-none transition duration-200 focus:border-white/20 focus:bg-white/[0.04]"
                  placeholder="Search transactions..."
                />
              </label>

              {/* User Avatar */}
              <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.01] px-2.5 py-1">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    className="h-6 w-6 rounded-full object-cover border border-white/10"
                    alt={`${displayName} avatar`}
                  />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-white uppercase">
                    {displayName.charAt(0)}
                  </div>
                )}
                <span className="hidden sm:inline text-xs font-medium text-white/70 max-w-[100px] truncate">{displayName}</span>
              </div>

              {/* Logout Button */}
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/80 transition hover:bg-white/[0.08] hover:text-white"
              >
                <LogOut size={12} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Page Layout Container */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 py-8 sm:px-8 space-y-8">
        
        {/* Page Greeting */}
        <section className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-white/60 mb-2">
              <Sparkles size={10} className="text-white/80" />
              <span>Workspace Active</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Welcome back, {displayName}
            </h1>
            <p className="text-xs text-white/45 mt-0.5">
              Coordinate income streams, analyze transaction histories, and adjust monthly thresholds.
            </p>
          </div>

          {/* Mobile Search block */}
          <label className="relative block md:hidden mt-3">
            <span className="sr-only">Search transactions</span>
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-lg border border-white/5 bg-white/[0.02] py-2 pl-9 pr-4 text-xs text-white placeholder-white/30 outline-none transition duration-200 focus:border-white/20"
              placeholder="Search transactions..."
            />
          </label>
        </section>

        {/* Notifications and status messages */}
        {(errorMsg || successMsg) && (
          <div
            role={errorMsg ? "alert" : "status"}
            className={`rounded-xl border p-4 text-xs font-semibold uppercase tracking-wider ${
              errorMsg
                ? "border-rose-500/20 bg-rose-500/5 text-rose-400"
                : "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
            }`}
          >
            {errorMsg || successMsg}
          </div>
        )}

        {/* Summary Metric Cards */}
        <section
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          aria-label="Financial summary"
        >
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className={`rounded-xl border p-6 backdrop-blur-md shadow-lg transition duration-200 hover:border-white/10 ${
                card.isPrimary
                  ? "border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent shadow-[0_0_24px_rgba(255,255,255,0.03)]"
                  : "border-white/5 bg-[#09090b]/80"
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">{card.label}</p>
              <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-white">{card.value}</h2>
            </div>
          ))}
        </section>

        {/* Quick Operations Row (Forms & Mini stats) */}
        <section className="grid gap-6 lg:grid-cols-2">
          
          {/* Add Transaction Form */}
          <form onSubmit={handleAddTransaction} className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-xl space-y-5">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-white/5 flex items-center justify-center border border-white/10">
                <Plus size={14} />
              </div>
              <h2 className="text-lg font-bold tracking-tight">Add Transaction</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title">
                <input
                  required
                  value={transactionForm.title}
                  onChange={(event) =>
                    setTransactionForm((form) => ({ ...form, title: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="Subscription, salary, utilities"
                />
              </Field>

              <Field label="Category">
                <input
                  required
                  value={transactionForm.category}
                  onChange={(event) =>
                    setTransactionForm((form) => ({ ...form, category: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="Food, Infrastructure, SaaS"
                />
              </Field>

              <Field label="Amount">
                <input
                  required
                  min="0.01"
                  step="0.01"
                  type="number"
                  value={transactionForm.amount}
                  onChange={(event) =>
                    setTransactionForm((form) => ({ ...form, amount: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="0.00"
                />
              </Field>

              <Field label="Type">
                <select
                  value={transactionForm.type}
                  onChange={(event) =>
                    setTransactionForm((form) => ({
                      ...form,
                      type: event.target.value as TransactionType,
                    }))
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-3.5 py-2.5 text-sm text-white outline-none transition duration-200 focus:border-white/30"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </Field>

              <Field label="Date">
                <input
                  required
                  type="date"
                  value={transactionForm.transaction_date}
                  onChange={(event) =>
                    setTransactionForm((form) => ({
                      ...form,
                      transaction_date: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </Field>

              <Field label="Note">
                <input
                  value={transactionForm.note}
                  onChange={(event) =>
                    setTransactionForm((form) => ({ ...form, note: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="Optional description"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save transaction"}
            </button>
          </form>

          {/* Budget Health Overview card */}
          <div className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-emerald-500 uppercase">Monthly snapshot</span>
                  <h2 className="mt-2 text-xl font-bold tracking-tight">Budget Health</h2>
                  <p className="mt-3 text-xs leading-relaxed text-white/55">
                    Maintain strict financial guidelines. Log transaction records, review budget limits, and complete pending bills before their deadlines.
                  </p>
                </div>
                <div className="rounded border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold">
                  {snapshot.budgets.length} budgets active
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Total Records</p>
                  <p className="mt-2 text-2xl font-extrabold text-white">{snapshot.transactions.length}</p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Budgets</p>
                  <p className="mt-2 text-2xl font-extrabold text-white">{snapshot.budgets.length}</p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Bills Due</p>
                  <p className="mt-2 text-2xl font-extrabold text-white">
                    {snapshot.bills.filter((b) => b.status === "upcoming").length}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/[0.06] pt-4 flex items-center justify-between text-[11px] text-white/40">
              <span>Database status: Online</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live Sync active
              </span>
            </div>
          </div>
        </section>

        {/* Charts & Gauges Section */}
        <section className="space-y-6">
          <Analytics transactions={snapshot.transactions} />
        </section>

        {/* Widgets row (Upcoming bills, Active budgets) */}
        <section className="grid gap-6 md:grid-cols-2">
          <UpcomingBills
            bills={snapshot.bills}
            onTogglePaid={(bill: Bill) =>
              runMutation(async () => {
                await updateBillStatus(
                  bill.id,
                  bill.status === "paid" ? "upcoming" : "paid"
                );
                await refreshSnapshot();
              }, "Bill status updated.")
            }
            onDelete={(id) =>
              runMutation(async () => {
                await deleteBill(id);
                await refreshSnapshot();
              }, "Bill removed.")
            }
          />
          <BudgetCard
            budgets={snapshot.budgets}
            transactions={snapshot.transactions}
            onDelete={(id) =>
              runMutation(async () => {
                await deleteBudget(id);
                await refreshSnapshot();
              }, "Budget limits removed.")
            }
          />
        </section>

        {/* Create operations Row (Create budget, Create bill) */}
        <section className="grid gap-6 md:grid-cols-2">
          
          {/* Create Budget form */}
          <form onSubmit={handleAddBudget} className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-xl space-y-5">
            <h2 className="text-lg font-bold tracking-tight">Create Budget Limit</h2>
            <div className="space-y-4">
              <Field label="Category">
                <input
                  required
                  value={budgetForm.category}
                  onChange={(event) =>
                    setBudgetForm((form) => ({ ...form, category: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="Food, Shopping, Travel"
                />
              </Field>
              <Field label="Monthly Limit">
                <input
                  required
                  min="0.01"
                  step="0.01"
                  type="number"
                  value={budgetForm.limit_amount}
                  onChange={(event) =>
                    setBudgetForm((form) => ({ ...form, limit_amount: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="500"
                />
              </Field>
              <Field label="Active Month">
                <input
                  required
                  type="month"
                  value={budgetForm.period}
                  onChange={(event) =>
                    setBudgetForm((form) => ({ ...form, period: event.target.value }))
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
              </Field>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90 disabled:opacity-50"
            >
              Save budget limit
            </button>
          </form>

          {/* Create Bill form */}
          <form onSubmit={handleAddBill} className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-xl space-y-5">
            <h2 className="text-lg font-bold tracking-tight">Create Recurring Bill</h2>
            <div className="space-y-4">
              <Field label="Service provider / Company">
                <input
                  required
                  value={billForm.company}
                  onChange={(event) =>
                    setBillForm((form) => ({ ...form, company: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="Netflix, AWS, Rent"
                />
              </Field>
              <Field label="Amount Due">
                <input
                  required
                  min="0.01"
                  step="0.01"
                  type="number"
                  value={billForm.amount}
                  onChange={(event) =>
                    setBillForm((form) => ({ ...form, amount: event.target.value }))
                  }
                  className={inputClass}
                  placeholder="19.99"
                />
              </Field>
              <Field label="Due date">
                <input
                  required
                  type="date"
                  value={billForm.due_date}
                  onChange={(event) =>
                    setBillForm((form) => ({ ...form, due_date: event.target.value }))
                  }
                  className={inputClass}
                />
              </Field>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90 disabled:opacity-50"
            >
              Save bill reminder
            </button>
          </form>
        </section>

        {/* Transactions History list */}
        <section className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-xl">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight">Transaction Log</h2>
              <p className="text-xs text-white/45 mt-0.5">
                Found {filteredTransactions.length} record{filteredTransactions.length === 1 ? "" : "s"} matches
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-white/40 text-[10px] font-bold uppercase tracking-wider">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Type</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.04]">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-white/40 text-sm">
                      No records matched the criteria.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((transaction: FinanceTransaction) => (
                    <tr
                      key={transaction.id}
                      className="group transition duration-150 hover:bg-white/[0.02]"
                    >
                      <td className="py-4 font-medium text-white">{transaction.title}</td>
                      <td className="py-4">
                        <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-white/70">
                          {transaction.category}
                        </span>
                      </td>
                      <td className="py-4 text-white/60">
                        {new Date(
                          `${transaction.transaction_date}T00:00:00`
                        ).toLocaleDateString()}
                      </td>
                      <td
                        className={`py-4 font-mono font-semibold ${
                          transaction.type === "income"
                            ? "text-emerald-400"
                            : "text-white"
                        }`}
                      >
                        {transaction.type === "income" ? "+" : "-"}
                        {currency.format(transaction.amount)}
                      </td>
                      <td className="py-4">
                        <span
                          className={`rounded px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            transaction.type === "income"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-white/5 text-white/60"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <button
                          type="button"
                          aria-label={`Delete ${transaction.title}`}
                          onClick={() =>
                            runMutation(async () => {
                              await deleteTransaction(transaction.id);
                              await refreshSnapshot();
                            }, "Transaction deleted.")
                          }
                          className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-white/[0.01] px-2.5 py-1.5 text-xs font-semibold text-white/40 transition hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/20"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer */}
<footer className="relative w-full border-t border-white/[0.06] mt-16 pt-12 pb-6 z-20">

  {/* Navigation */}
  <nav
    className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40"
    aria-label="Footer navigation"
  >
    <Link
      to="/terms"
      className="transition-colors duration-200 hover:text-white"
    >
      About
    </Link>

    <Link
      to="/dashboard"
      className="transition-colors duration-200 hover:text-white"
    >
      Work
    </Link>

    <a
      href="mailto:hello@spendee.app"
      className="transition-colors duration-200 hover:text-white"
    >
      Contact
    </a>

    <Link
      to="/privacy"
      className="transition-colors duration-200 hover:text-white"
    >
      Privacy
    </Link>
  </nav>

  {/* Copyright */}
  <p className="mt-8 text-center text-[10px] font-mono tracking-widest uppercase text-white/30">
    © {currentYear} SPENDEE. ALL RIGHTS RESERVED.
  </p>

  {/* Divider */}
  <div className="mx-auto mt-12 mb-8 h-px w-4/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

  {/* Brand */}
  <section className="relative overflow-hidden text-center select-none pb-10">

    <h1 className="text-[clamp(4.2rem,16vw,16rem)] font-black uppercase leading-[0.76] tracking-[0.05em] text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.08)]">
      SPENDEE
    </h1>

    <div
      aria-hidden="true"
      className="pointer-events-none -mt-[0.06em] text-[clamp(4.2rem,16vw,16rem)] font-black uppercase leading-[0.76] tracking-[0.05em] text-white/15 blur-[0.6px]"
      style={{
        transform: "scaleY(-1)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 30%, transparent 75%)",
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 30%, transparent 75%)",
      }}
    >
      SPENDEE
    </div>

  </section>

</footer>

      </main>
    </div>
  );
}
