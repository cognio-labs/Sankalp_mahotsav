import { Suspense } from "react";
import { connection } from "next/server";
import { hasAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import { listRegistrations, type RegistrationListRow } from "@/lib/supabase";
import { LoginForm } from "./LoginForm";
import { RegistrationsTable } from "./RegistrationsTable";

export default function AdminPage() {
  return (
    <main className="min-h-screen">
      {/* Session + data are read at request time, so they stream in behind this boundary. */}
      <Suspense fallback={<Loading />}>
        <AdminContent />
      </Suspense>
    </main>
  );
}

async function AdminContent() {
  // Credentials come from environment variables, so nothing here may be prerendered at
  // build time (that would freeze "not set up" / a stale state into the static page).
  await connection();

  if (!isAdminConfigured()) {
    return (
      <Message
        title="Admin access isn't set up"
        body="Set ADMIN_USERNAME and ADMIN_PASSWORD in the server's environment variables, then redeploy."
      />
    );
  }

  if (!(await hasAdminSession())) {
    return <LoginForm />;
  }

  let rows: RegistrationListRow[];
  try {
    rows = await listRegistrations();
  } catch (error) {
    console.error("Admin: could not load registrations:", error);
    return (
      <Message
        title="Couldn't load registrations"
        body="The database didn't respond. Please try again in a moment."
        retry
      />
    );
  }

  return <RegistrationsTable rows={rows} />;
}

function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E8D8BC] border-t-[#5E1216]" role="status" aria-label="Loading" />
    </div>
  );
}

function Message({ title, body, retry }: { title: string; body: string; retry?: boolean }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4">
      <div className="w-full rounded-3xl border-2 border-[#D49635]/50 bg-[#FFFCF6] p-8 text-center shadow-xl">
        <h1 className="font-display text-3xl font-bold text-[#5E1216]">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4A362A]">{body}</p>
        {retry && (
          <a
            href="/admin"
            className="mt-6 inline-flex rounded-full bg-[#5E1216] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FDF8EF] hover:bg-[#7A1B1F]"
          >
            Try again
          </a>
        )}
      </div>
    </div>
  );
}
