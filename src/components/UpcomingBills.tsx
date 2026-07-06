import type { Bill } from "../../backend/services/finance";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function UpcomingBills({
  bills,
  onTogglePaid,
  onDelete,
}: {
  bills: Bill[];
  onTogglePaid: (bill: Bill) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-[0_24px_50px_rgba(0,0,0,0.6)] text-white">
      <h2 className="mb-6 text-xl font-bold tracking-tight">Bills</h2>

      <div className="space-y-4">
        {bills.length === 0 ? (
          <p className="rounded-lg border border-white/5 bg-white/[0.01] p-4 text-center text-sm text-white/40">
            Add recurring bills to stay ahead of due dates.
          </p>
        ) : (
          bills.map((bill) => (
            <div
              key={bill.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.06] bg-white/[0.01] p-4 transition duration-200 hover:border-white/10"
            >
              <div>
                <h3 className="font-semibold text-white/95">{bill.company}</h3>
                <p className="text-xs text-white/45 mt-0.5">
                  Due {new Date(`${bill.due_date}T00:00:00`).toLocaleDateString()}
                </p>
              </div>

              <div className="text-right">
                <p className="font-bold text-white">{currency.format(bill.amount)}</p>
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onTogglePaid(bill)}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition ${
                      bill.status === "paid"
                        ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                        : "bg-white/[0.04] text-white/70 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    {bill.status === "paid" ? "Paid" : "Mark paid"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(bill.id)}
                    className="rounded px-2.5 py-1 text-xs font-semibold text-white/30 transition hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
