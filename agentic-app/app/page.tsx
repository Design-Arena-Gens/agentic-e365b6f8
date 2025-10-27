import { Suspense } from "react";

import { CompanyCard } from "@/components/company-card";
import { companies } from "@/data/companies";
import { fetchCompanyContact } from "@/lib/fetchContact";

async function loadCompanies() {
  const results = await Promise.all(
    companies.map((company) => fetchCompanyContact(company)),
  );

  return results.sort((a, b) => a.name.localeCompare(b.name));
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 pb-16">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-20 pt-16 sm:px-10">
        <header className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200">
            AI Internships · India
          </div>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Direct email contacts for Indian AI consultancies hiring interns
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-200">
            The list below scans each company&apos;s official contact page in
            real-time and surfaces every email address it can find. Use it to
            reach out for AI consultancy internships without spending hours
            hunting for the right inbox.
          </p>
        </header>
        <Suspense fallback={<LoadingState />}>
          <CompanyGrid />
        </Suspense>
        <section className="rounded-2xl border border-white/10 bg-white/5 p-8 text-slate-100 shadow-lg backdrop-blur">
          <h2 className="text-2xl font-semibold text-white">
            Tips for outreach that gets noticed
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
            <li>
              • Lead with a 2-sentence summary of your AI skills and how they
              match the company&apos;s focus.
            </li>
            <li>
              • Attach or link to a GitHub project or case study demonstrating
              measurable impact.
            </li>
            <li>
              • Offer a clear timeline for availability and mention relocation
              flexibility if relevant.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

async function CompanyGrid() {
  const data = await loadCompanies();

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {data.map((company) => (
        <CompanyCard key={company.name} company={company} />
      ))}
    </section>
  );
}

function LoadingState() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-48 animate-pulse rounded-xl border border-slate-800 bg-slate-900/80"
        />
      ))}
    </div>
  );
}
