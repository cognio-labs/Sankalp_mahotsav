"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import logo from "../../../public/images/science-divine-logo.png";

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.message || "Could not sign in. Please try again.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const input =
    "mt-2 w-full rounded-xl border border-[#E8D8BC] bg-[#FDF8EF] px-4 py-3 text-sm text-[#261812] placeholder:text-[#9C8677] focus:border-[#5E1216] focus:bg-[#FFFCF6] focus:outline-none focus:ring-2 focus:ring-[#D49635]/30";
  const label = "block text-xs font-bold uppercase tracking-[0.12em] text-[#5E1216]";

  return (
    <div className="mx-auto flex min-h-[80vh] w-full max-w-md items-center px-4 py-12">
      <form
        onSubmit={onSubmit}
        className="w-full rounded-3xl border-2 border-[#D49635]/50 bg-[#FFFCF6] p-7 shadow-xl sm:p-9"
      >
        <div className="flex flex-col items-center text-center">
          <Image src={logo} alt="Science Divine" priority className="h-14 w-auto" />
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#F6ECDA] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A6213]">
            <Lock className="h-3.5 w-3.5" />
            Admin only
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#5E1216]">Sign in</h1>
          <p className="mt-1 text-sm text-[#695347]">Registrations dashboard</p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            {error}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor="admin-username" className={label}>
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              required
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={input}
            />
          </div>

          <div>
            <label htmlFor="admin-password" className={label}>
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={show ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${input} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 mt-1 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#695347] hover:bg-[#F6ECDA]"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5E1216] via-[#7A1B1F] to-[#5E1216] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#FDF8EF] shadow-md transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>
    </div>
  );
}
