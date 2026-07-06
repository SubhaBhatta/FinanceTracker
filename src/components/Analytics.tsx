import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";
import type { FinanceTransaction } from "../../backend/services/finance";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function monthLabel(date: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short" }).format(
    new Date(`${date}T00:00:00`)
  );
}

export default function Analytics({
  transactions,
}: {
  transactions: FinanceTransaction[];
}) {
  const recentMonths = [...transactions]
    .sort((a, b) => a.transaction_date.localeCompare(b.transaction_date))
    .reduce<Record<string, number>>((acc, transaction) => {
      const key = monthLabel(transaction.transaction_date);
      const signedAmount =
        transaction.type === "income" ? transaction.amount : -transaction.amount;
      acc[key] = (acc[key] ?? 0) + signedAmount;
      return acc;
    }, {});

  const spendingByCategory = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce<Record<string, number>>((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] ?? 0) + transaction.amount;
      return acc;
    }, {});

  const lineData = {
    labels: Object.keys(recentMonths),
    datasets: [
      {
        label: "Net cashflow",
        data: Object.values(recentMonths),
        borderColor: "#ffffff",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#ffffff",
      },
    ],
  };

  const doughnutData = {
    labels: Object.keys(spendingByCategory),
    datasets: [
      {
        data: Object.values(spendingByCategory),
        backgroundColor: ["#38bdf8", "#6366f1", "#ec4899", "#14b8a6", "#f59e0b"],
        borderWidth: 1,
        borderColor: "rgba(9, 9, 11, 0.8)",
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "rgba(255, 255, 255, 0.6)",
          font: {
            family: "Inter, sans-serif",
            size: 11,
          },
        },
      },
      tooltip: {
        backgroundColor: "#09090b",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.04)",
        },
        ticks: {
          color: "rgba(255, 255, 255, 0.4)",
          font: {
            family: "Inter, sans-serif",
            size: 10,
          },
        },
      },
      y: {
        grid: {
          color: "rgba(255, 255, 255, 0.04)",
        },
        ticks: {
          color: "rgba(255, 255, 255, 0.4)",
          font: {
            family: "Inter, sans-serif",
            size: 10,
          },
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right" as const,
        labels: {
          color: "rgba(255, 255, 255, 0.6)",
          font: {
            family: "Inter, sans-serif",
            size: 11,
          },
        },
      },
      tooltip: {
        backgroundColor: "#09090b",
        bodyColor: "#ffffff",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
      },
    },
  };

  const hasTransactions = transactions.length > 0;
  const hasSpending = Object.keys(spendingByCategory).length > 0;

  return (
    <div className="grid gap-6 lg:grid-cols-3 text-white">
      <div className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-[0_24px_50px_rgba(0,0,0,0.6)] lg:col-span-2">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight">Cashflow</h2>
          <span className="text-sm font-semibold text-white/70 bg-white/5 px-2.5 py-1 rounded">
            Total: {currency.format(Object.values(recentMonths).reduce((sum, value) => sum + value, 0))}
          </span>
        </div>

        <div className="h-72">
          {hasTransactions ? (
            <Line data={lineData} options={lineOptions} />
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg border border-white/5 bg-white/[0.01] text-sm text-white/40">
              Add transactions to see your cashflow.
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-md p-6 shadow-[0_24px_50px_rgba(0,0,0,0.6)]">
        <h2 className="mb-6 text-xl font-bold tracking-tight">Spending</h2>

        <div className="h-72">
          {hasSpending ? (
            <Doughnut
              data={doughnutData}
              options={doughnutOptions}
            />
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg border border-white/5 bg-white/[0.01] text-sm text-white/40">
              Expenses will appear here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
