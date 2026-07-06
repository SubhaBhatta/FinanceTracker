import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import "./index.css";

const Intro = lazy(() => import("./pages/Intro"));
const NotFound = lazy(() => import("./pages/NotFound"));
const LoginPage = lazy(() => import("./pages/login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const SignupForm = lazy(() => import("./pages/signup"));
const Legal = lazy(() => import("./pages/Legal"));

function AppFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-700">
      <p className="text-sm font-medium">Loading Spendee...</p>
    </main>
  );
}

export default function App() {
  return (
    <Suspense fallback={<AppFallback />}>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/terms" element={<Legal />} />
        <Route path="/privacy" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
