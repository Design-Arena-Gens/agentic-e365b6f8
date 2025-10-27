"use client";

type Props = {
  email: string;
};

export function CopyEmailButton({ email }: Props) {
  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(email);
    } catch (error) {
      console.error("Failed to copy email", error);
    }
  }

  return (
    <button
      onClick={copyToClipboard}
      className="inline-flex items-center gap-2 rounded-full border border-sky-200 px-3 py-1 text-sm text-sky-700 transition hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-900/40"
      type="button"
    >
      {email}
      <span aria-hidden="true" className="text-xs">
        ⎘
      </span>
    </button>
  );
}
