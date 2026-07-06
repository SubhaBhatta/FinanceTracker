import type { Budget, FinanceTransaction } from "../../backend/services/finance";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function BudgetCard({
  budgets,
  transactions,
  onDelete,
}: {
  budgets: Budget[];
  transactions: FinanceTransaction[];
  onDelete: (id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-[0_24px_50px_rgba(0,0,0,0.6)] text-white">
      <h2 className="text-xl font-bold tracking-tight">Budgets</h2>

      <div className="mt-6 space-y-5">
        {budgets.length === 0 ? (
          <p className="rounded-lg border border-white/5 bg-white/[0.01] p-4 text-center text-sm text-white/40">
            Add a budget to track category spending.
          </p>
        ) : (
          budgets.map((budget) => {
            const spent = transactions
              .filter(
                (transaction) =>
                  transaction.type === "expense" &&
                  transaction.category.toLowerCase() === budget.category.toLowerCase()
              )
              .reduce((sum, transaction) => sum + transaction.amount, 0);
            const percent = Math.min((spent / budget.limit_amount) * 100, 100);

            return (
              <div key={budget.id} className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white/95">{budget.category}</h3>
                    <p className="mt-1 text-xs text-white/45">
                      {currency.format(spent)} of {currency.format(budget.limit_amount)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDelete(budget.id)}
                    className="rounded px-2.5 py-1 text-xs font-semibold text-white/30 transition hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      percent >= 90 ? "bg-rose-500" : "bg-white"
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
