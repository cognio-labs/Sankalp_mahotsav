"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  LogOut,
  Mail,
  Search,
  Users,
  UserCheck,
  AlertTriangle,
} from "lucide-react";
import logo from "../../../public/images/science-divine-logo.png";

export interface AdminRegistration {
  id: string;
  reference_id: string;
  seat_number: string;
  full_name: string;
  email: string;
  mobile: string;
  city: string;
  attendees: number;
  pass_email_status: "pending" | "sent" | "failed";
  created_at: string;
}

const PAGE_SIZE = 25;

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const STATUS_STYLE: Record<AdminRegistration["pass_email_status"], string> = {
  sent: "bg-[#EAF3E6] text-[#2F5A23]",
  failed: "bg-[#FBE6E4] text-[#8A1C16]",
  pending: "bg-[#FBEFD9] text-[#7A4A0C]",
};

export function RegistrationsTable({ rows }: { rows: AdminRegistration[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);

  const stats = useMemo(() => {
    let attendees = 0;
    let sent = 0;
    let failed = 0;
    for (const r of rows) {
      attendees += r.attendees;
      if (r.pass_email_status === "sent") sent += 1;
      if (r.pass_email_status === "failed") failed += 1;
    }
    return { attendees, sent, failed };
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    const digits = q.replace(/\D/g, "");
    return rows.filter(
      (r) =>
        r.full_name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.seat_number.toLowerCase().includes(q) ||
        r.reference_id.toLowerCase().includes(q) ||
        (digits.length > 0 && r.mobile.replace(/\D/g, "").includes(digits))
    );
  }, [rows, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const start = safePage * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/admin/logout", { method: "POST" });
    } finally {
      router.refresh();
    }
  }

  const statCard = (
    icon: React.ReactNode,
    label: string,
    value: number,
    tone = "text-[#5E1216]"
  ) => (
    <div className="flex items-center gap-4 rounded-2xl border border-[#E8D8BC] bg-[#FFFCF6] p-4 shadow-xs">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6ECDA] text-[#9A6213]">
        {icon}
      </span>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6213]">{label}</p>
        <p className={`font-display text-3xl font-bold leading-none ${tone}`}>{value.toLocaleString("en-IN")}</p>
      </div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Image src={logo} alt="Science Divine" priority className="h-12 w-auto" />
          <div>
            <h1 className="font-display text-3xl font-bold leading-tight text-[#5E1216] sm:text-4xl">
              Registrations
            </h1>
            <p className="text-sm text-[#695347]">Shiksha Sewa Sankalp Mahotsav • 13 December 2026</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/admin/export"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5E1216] via-[#7A1B1F] to-[#5E1216] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FDF8EF] shadow-md transition-all hover:brightness-110"
          >
            <Download className="h-4 w-4" />
            Download Excel
          </a>
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className="inline-flex items-center gap-2 rounded-full border border-[#D49635] bg-[#FFFCF6] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#5E1216] transition-colors hover:bg-[#F6ECDA] disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCard(<UserCheck className="h-5 w-5" />, "Registrations", rows.length)}
        {statCard(<Users className="h-5 w-5" />, "Total attendees", stats.attendees)}
        {statCard(<Mail className="h-5 w-5" />, "Passes emailed", stats.sent, "text-[#2F5A23]")}
        {statCard(
          <AlertTriangle className="h-5 w-5" />,
          "Email failed",
          stats.failed,
          stats.failed > 0 ? "text-[#8A1C16]" : "text-[#5E1216]"
        )}
      </div>

      {/* Search */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-md">
          <span className="sr-only">Search registrations</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A6213]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search name, email, phone, city, seat…"
            className="w-full rounded-full border border-[#E8D8BC] bg-[#FFFCF6] py-3 pl-11 pr-4 text-sm text-[#261812] placeholder:text-[#9C8677] focus:border-[#5E1216] focus:outline-none focus:ring-2 focus:ring-[#D49635]/30"
          />
        </label>
        <p className="text-sm text-[#695347]">
          {query ? (
            <>
              <strong className="text-[#5E1216]">{filtered.length}</strong> of {rows.length} match
            </>
          ) : (
            <>
              <strong className="text-[#5E1216]">{rows.length}</strong> registration{rows.length === 1 ? "" : "s"}
            </>
          )}
          <span className="hidden sm:inline"> • Excel includes everyone</span>
        </p>
      </div>

      {/* Table */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#E8D8BC] bg-[#FFFCF6] shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead>
              <tr className="bg-[#5E1216] text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2C97D]">
                <th className="px-4 py-3.5">#</th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Phone</th>
                <th className="px-4 py-3.5">City</th>
                <th className="px-4 py-3.5 text-center">People</th>
                <th className="px-4 py-3.5">Seat</th>
                <th className="px-4 py-3.5">Pass email</th>
                <th className="px-4 py-3.5">Registered (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8BC]/70 text-[#261812]">
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-14 text-center text-[#695347]">
                    {rows.length === 0 ? "No registrations yet." : "No registrations match your search."}
                  </td>
                </tr>
              ) : (
                visible.map((r, i) => (
                  <tr key={r.id} className="transition-colors odd:bg-[#FFFCF6] even:bg-[#FBF5E8] hover:bg-[#F6ECDA]">
                    <td className="px-4 py-3 text-[#9A6213]">{start + i + 1}</td>
                    <td className="px-4 py-3 font-semibold text-[#5E1216]">{r.full_name}</td>
                    <td className="px-4 py-3">
                      <a href={`mailto:${r.email}`} className="hover:text-[#5E1216] hover:underline">
                        {r.email}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <a href={`tel:${r.mobile.replace(/[^\d+]/g, "")}`} className="hover:text-[#5E1216] hover:underline">
                        {r.mobile}
                      </a>
                    </td>
                    <td className="px-4 py-3">{r.city}</td>
                    <td className="px-4 py-3 text-center font-semibold">{r.attendees}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[13px] font-bold text-[#5E1216]">
                      {r.seat_number}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${STATUS_STYLE[r.pass_email_status]}`}
                      >
                        {r.pass_email_status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#695347]">
                      {dateFormat.format(new Date(r.created_at))}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filtered.length > PAGE_SIZE && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E8D8BC] bg-[#FDF8EF] px-4 py-3 sm:flex-row">
            <p className="text-sm text-[#695347]">
              Showing {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage(Math.max(0, safePage - 1))}
                disabled={safePage === 0}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-[#E8D8BC] bg-[#FFFCF6] px-3 text-xs font-bold uppercase tracking-[0.1em] text-[#5E1216] hover:bg-[#F6ECDA] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <span className="px-2 text-sm text-[#4A362A]">
                Page {safePage + 1} / {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage(Math.min(pageCount - 1, safePage + 1))}
                disabled={safePage >= pageCount - 1}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-[#E8D8BC] bg-[#FFFCF6] px-3 text-xs font-bold uppercase tracking-[0.1em] text-[#5E1216] hover:bg-[#F6ECDA] disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
