"use client";

interface FiverrAtsBannerProps {
  score?: number;
  missingKeywordsCount?: number;
  gigUrl?: string;
}

const FIVERR_ATS_GIG_URL = "https://www.fiverr.com/udara1982/YOUR-ATS-RESUME-GIG-SLUG";

export default function FiverrAtsBanner({
  score,
  missingKeywordsCount,
  gigUrl = FIVERR_ATS_GIG_URL,
}: FiverrAtsBannerProps) {
  const isLowScore = typeof score === "number" && score < 80;
  const separator = gigUrl.includes("?") ? "&" : "?";
  const trackedUrl = `${gigUrl}${separator}utm_source=resumeclimbai&utm_medium=ats_result_banner&utm_campaign=ats_resume_fix`;

  const handleClick = () => {
    if (typeof window !== "undefined") {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "fiverr_cta_click", {
        event_category: "conversion",
        event_label: "resumeclimbai_ats_result_banner",
        ats_score: score ?? "unknown",
      });
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-5 text-white shadow-lg sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <span
            className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${
              isLowScore
                ? "bg-amber-500/20 text-amber-300"
                : "bg-emerald-500/20 text-emerald-300"
            }`}
          >
            {isLowScore
              ? `ATS Score: ${score}/100 — High Rejection Risk`
              : "Recruiter & ATS Optimization"}
          </span>

          <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
            {isLowScore
              ? "Don't let ATS filters auto-reject your resume. Get an 85+ score in 24h."
              : "Want a human-polished, ATS-winning resume tailored to your target role?"}
          </h3>

          <p className="text-sm leading-relaxed text-slate-300">
            {missingKeywordsCount && missingKeywordsCount > 0
              ? `You're missing ${missingKeywordsCount} key job-description keywords. `
              : ""}
            I&apos;ll rewrite your bullets with measurable impact, fix ATS
            parsing layout issues, and optimize keywords for your exact job
            title.
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-slate-400">
            <span>✓ Keyword &amp; Bullet Rewrite</span>
            <span>✓ Clean ATS-Safe Formatting</span>
            <span>✓ Protected via Fiverr</span>
          </div>
        </div>

        <a
          href={trackedUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-md transition hover:bg-emerald-400"
        >
          Optimize My Resume on Fiverr →
        </a>
      </div>
    </div>
  );
}