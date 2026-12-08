import type { Metadata } from "next";
import Link from "next/link";

const PAGE_URL = "https://www.resumeclimbai.com/terms-of-service";
const PAGE_TITLE = "Terms of Service";
const PAGE_DESCRIPTION =
  "Terms of Service for ResumeClimb AI, including acceptable use, AI-generated content, resume accuracy, ATS estimates, and service limitations.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "ResumeClimb AI",
    title: `${PAGE_TITLE} | ResumeClimb AI`,
    description: PAGE_DESCRIPTION,
  },
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>

        <p className="mt-4 text-slate-400">Last updated: August 24, 2026</p>

        <div className="mt-10 space-y-8 leading-7 text-slate-300">
          <section>
            <h2 className="text-2xl font-semibold text-white">
              1. About ResumeClimb AI
            </h2>
            <p className="mt-3">
              ResumeClimb AI provides resume-writing tools, job-description
              comparison features, ATS-related educational estimates, and
              practical career guidance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              2. Your responsibility
            </h2>
            <p className="mt-3">
              You are responsible for reviewing and verifying all information
              before using it in a resume, job application, or other
              professional document. Do not add skills, qualifications,
              achievements, metrics, or experience that are not true.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              3. AI-generated content
            </h2>
            <p className="mt-3">
              AI-generated suggestions may be incomplete, inaccurate, or
              unsuitable for a particular job. ResumeClimb AI is designed to
              help improve wording and relevance, not to replace your own
              judgment or verification.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              4. ATS scores and job outcomes
            </h2>
            <p className="mt-3">
              ATS scores, keyword matches, and resume assessments are
              educational estimates only. They do not represent an
              employer&apos;s actual applicant tracking system and do not
              guarantee interviews, employment, rankings, or other outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              5. Acceptable use
            </h2>
            <p className="mt-3">
              You may not misuse the service, attempt unauthorized access,
              interfere with its operation, use it for unlawful purposes, or
              submit content that violates applicable laws or third-party
              rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              6. Availability and changes
            </h2>
            <p className="mt-3">
              Features may be updated, changed, suspended, or discontinued at
              any time. We do not guarantee uninterrupted or error-free
              availability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              7. Limitation of liability
            </h2>
            <p className="mt-3">
              To the extent permitted by law, ResumeClimb AI is provided without
              guarantees regarding employment outcomes or the accuracy of
              AI-generated suggestions. Users remain responsible for their final
              documents and decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">8. Contact</h2>
            <p className="mt-3">
              If you have questions about these Terms of Service, reach out
              through our{" "}
              <Link
                href="/contact"
                className="font-medium text-blue-400 underline underline-offset-4 transition hover:text-blue-300"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}