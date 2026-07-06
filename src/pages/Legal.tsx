import { Link, useLocation } from "react-router-dom";
import { ShieldCheck, FileText, ArrowLeft } from "lucide-react";

const content = {
  "/terms": {
    title: "Terms of Service",
    icon: FileText,
    body: `By using Spendee, you agree to use the platform responsibly and only with accounts you are authorized to access.

This application is intended as a demonstration and educational project. Before using it with real financial information, you should connect your own Supabase project, configure Row Level Security (RLS), and secure your authentication system.

Spendee is provided "as is" without warranties. Users are responsible for maintaining the security of their own accounts and data.`,
  },

  "/privacy": {
    title: "Privacy Policy",
    icon: ShieldCheck,
    body: `Your privacy matters.

Spendee uses Supabase Authentication to securely manage sign-ins. Personal data is only stored according to your own Supabase project's configuration.

Before deploying this application, ensure your database policies, storage permissions, encryption, and retention settings meet your legal and security requirements.

We recommend enabling Row Level Security and limiting public access to sensitive information.`,
  },
};

export default function Legal() {
  const { pathname } = useLocation();
  const page = content[pathname as keyof typeof content] ?? content["/terms"];

  const Icon = page.icon;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030712] px-6 py-20">

      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[160px]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[180px]" />
    </div>

      {/* Card */}
      <section className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.5)]">

        {/* Header */}
        <div className="border-b border-white/10 p-10">

          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg">
            <Icon size={30} />
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white">
            {page.title}
          </h1>

          <p className="mt-3 max-w-xl text-base leading-7 text-slate-400">
            Please read the following information carefully before using
            Spendee.
          </p>

        </div>

        {/* Body */}
        <div className="space-y-6 p-10">

          <p className="text-[15px] leading-8 text-slate-300 whitespace-pre-line">
            {page.body}
          </p>

          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
            <h3 className="mb-2 font-semibold text-cyan-300">
              Important
            </h3>

            <p className="text-sm leading-7 text-slate-400">
              This project is intended for educational purposes. If you plan
              to use it in production, make sure authentication, database
              permissions, encryption, backups, and security policies are
              correctly configured.
            </p>
          </div>

          <Link
            to="/signup"
            className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]"
          >
            <ArrowLeft
              size={18}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Signup
          </Link>

        </div>

      </section>

    </main>
  );
}