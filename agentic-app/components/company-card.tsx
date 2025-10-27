import Link from "next/link";

import { CopyEmailButton } from "@/components/copy-email-button";
import { CompanyContact } from "@/lib/fetchContact";

type Props = {
  company: CompanyContact;
};

export function CompanyCard({ company }: Props) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {company.name}
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {company.city}, {company.state}
        </p>
      </header>
      <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
        {company.focus}
      </p>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <dt className="w-20 shrink-0 text-zinc-500 dark:text-zinc-400">
            Website
          </dt>
          <dd>
            <Link
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 underline-offset-2 hover:underline"
            >
              {company.website.replace(/^https?:\/\//, "")}
            </Link>
          </dd>
        </div>
        <div className="flex items-start gap-2">
          <dt className="w-20 shrink-0 pt-1 text-zinc-500 dark:text-zinc-400">
            Emails
          </dt>
          <dd className="flex flex-col gap-2">
            {company.emails.length > 0 ? (
              company.emails.map((email) => (
                <CopyEmailButton key={email} email={email} />
              ))
            ) : (
              <span className="text-zinc-500">
                No email detected. Try the contact form below.
              </span>
            )}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="w-20 shrink-0 text-zinc-500 dark:text-zinc-400">
            Contact
          </dt>
          <dd>
            <Link
              href={company.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 underline-offset-2 hover:underline"
            >
              Contact Page
            </Link>
          </dd>
        </div>
      </dl>
      <p
        className={`mt-4 text-xs ${
          company.error
            ? "text-amber-600 dark:text-amber-400"
            : "text-zinc-400"
        }`}
      >
        {company.error
          ? company.error
          : `Last checked ${company.fetchedAt ? new Date(company.fetchedAt).toLocaleString() : "recently"}`}
      </p>
    </article>
  );
}
