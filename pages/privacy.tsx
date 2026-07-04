import Head from "next/head";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export default function PrivacyNotice() {
  return (
    <>
      <Head>
        <title>Global Privacy Notice – ANTS Platform</title>
        <meta
          name="description"
          content="ANTS Platform Global Privacy Notice — learn how we collect, use, and protect your personal information."
        />
        <link rel="canonical" href="https://agenticants.ai/privacy" />
      </Head>

      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <article className="prose prose-neutral dark:prose-invert max-w-none">
            <h1>ANTS Platform Global Privacy Notice</h1>
            <p className="text-muted-foreground text-sm">
              <strong>Effective Date:</strong> March 2026
            </p>

            <p>
              ANTS Platform is an AI Governance, Observability, and Safeguards platform designed to
              help organizations discover, monitor, and govern AI agents and LLM-driven workflows
              across SaaS, cloud, and enterprise systems. ANTS Platform provides capabilities such as AI
              agent inventory, runtime tracing and audit logs, policy enforcement, risk and compliance
              monitoring, and AI cost/usage visibility.
            </p>

            <p>
              This Global Privacy Notice (&quot;Notice&quot;) describes how ANTS Platform, Inc. and its
              affiliated entities (collectively, &quot;ANTS Platform,&quot; &quot;we,&quot; &quot;us,&quot;
              or &quot;our&quot;) may collect, use, maintain, disclose, and otherwise process personal
              information when you:
            </p>
            <ul>
              <li>
                Visit or interact with our websites and web properties (e.g., agenticants.ai, and any
                public subdomains; collectively, &quot;Websites&quot;);
              </li>
              <li>Interact with our social media pages;</li>
              <li>Register for or attend events, webinars, or demos;</li>
              <li>Download whitepapers, reports, or other materials;</li>
              <li>Communicate with us, including via sales, support, or marketing; or</li>
              <li>
                Inquire about our &quot;Offerings,&quot; which may include cloud-based software,
                technical support, training, and professional services.
              </li>
            </ul>

            <p>
              For purposes of this Notice, &quot;user,&quot; &quot;you,&quot; and &quot;your&quot; refer
              to individuals whose personal information we may collect.
            </p>
            <p>
              If you have questions about our use of personal information, or wish to exercise privacy
              rights, please contact us at{" "}
              <a
                href="mailto:privacy@agenticants.ai"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                privacy@agenticants.ai
              </a>
              .
            </p>
            <p>
              Our Websites may contain links to third-party sites whose privacy practices may differ
              from ours. If you submit personal information to those sites, your information will be
              governed by their privacy notices. We encourage you to read the privacy notice of every
              website you visit.
            </p>
            <p>
              <strong>Children.</strong> Our Websites and Offerings are not directed at children, and
              we do not knowingly collect personal information from individuals under 16.
            </p>

            <hr />

            <h2>Scope and Exclusions</h2>
            <p>
              This Notice does <strong>not</strong> apply to personal information that our customers
              upload, submit, or make available to us when they use our enterprise Offerings
              (&quot;Customer Data&quot;). In those situations, ANTS Platform generally acts as a service
              provider/processor on behalf of the customer, and the customer&apos;s privacy terms and
              instructions govern.
            </p>
            <p>
              This Notice also does not apply where a responsible third party (such as a partner,
              reseller, or marketplace provider) independently collects and uses your personal
              information.
            </p>

            <hr />

            <h2>1. What Types of Personal Information Do We Collect?</h2>
            <p>We may collect the following categories of personal information:</p>

            <h3>Business Contact Information</h3>
            <p>
              First and last name, job title, employer name, work address, work email, and work
              telephone number. If you provide additional information (e.g., personal email or phone
              number), we may collect that information as well.
            </p>

            <h3>Technical and Device Information</h3>
            <p>
              IP address, browser type and settings, device identifiers, operating system, internet
              service provider, approximate location (derived from IP address), and technical
              information about how you interact with our Websites. If you log in to a portal, we may
              collect usernames and other authentication details.
            </p>

            <h3>Financial and Subscription Information (Website context)</h3>
            <p>
              If you purchase paid event tickets or other items through our Websites (if applicable),
              we may collect transaction metadata and payment details (generally processed by
              third-party payment processors).
            </p>

            <h3>Audio and Visual Data</h3>
            <p>
              If you attend or present at an ANTS Platform event (in-person or virtual), participate in
              a webinar, or consent to being recorded, we may process recordings, your voice and
              image, and other information you provide (e.g., professional bio).
            </p>

            <h3>Cookies and Analytics Data</h3>
            <p>
              We and our service providers may use cookies, SDKs, pixels, local storage (HTML5),
              scripts, and similar technologies to enable website functionality, analyze performance,
              and improve user experience. Some technologies may support personalized content and
              measurement across devices where permitted by law and your choices.
            </p>
            <p>
              For more information about cookies and similar technologies, please see our{" "}
              <Link href="/cookies" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                Cookie Policy
              </Link>
              .
            </p>

            <h3>Feedback and Community Data</h3>
            <p>
              If we offer forums, surveys, or feedback channels, we may collect your posts, responses,
              and other feedback. Feedback is considered voluntarily provided, and we may use it to
              improve our products and services.
            </p>

            <h3>California (CCPA/CPRA) Categories</h3>
            <p>
              In the preceding 12 months, we may have collected identifiers, commercial information,
              internet/network activity, approximate geolocation, and audio/visual information as
              described above.
            </p>

            <hr />

            <h2>2. When Do We Collect Personal Information?</h2>
            <p>We may collect personal information when you:</p>
            <ul>
              <li>Register for events or webinars</li>
              <li>Subscribe to newsletters</li>
              <li>Download content (whitepapers, reports, briefs)</li>
              <li>Request a demo or contact sales/support</li>
              <li>Visit our Websites (cookies and analytics)</li>
              <li>Participate in surveys or community features</li>
              <li>Attend recorded events (where permitted)</li>
            </ul>

            <hr />

            <h2>3. How Do We Use Personal Information?</h2>
            <p>We may use personal information to:</p>
            <ul>
              <li>Provide requested resources and communications</li>
              <li>Manage website accounts or registrations</li>
              <li>Send service-related communications</li>
              <li>Send marketing communications consistent with your preferences</li>
              <li>Improve website performance and user experience</li>
              <li>Analyze research and feedback</li>
              <li>Maintain security and prevent fraud</li>
              <li>Comply with legal and regulatory obligations</li>
              <li>Enforce our agreements</li>
              <li>Support corporate transactions</li>
              <li>Work with professional advisors</li>
            </ul>

            <hr />

            <h2>4. What Sources Provide Us with Personal Information?</h2>
            <p>We may collect personal information from:</p>
            <ul>
              <li>You directly</li>
              <li>Your organization</li>
              <li>Partners and resellers (where lawful)</li>
              <li>Social media platforms</li>
              <li>Public sources</li>
              <li>Service providers</li>
              <li>Referrals (where we reasonably believe lawful basis exists)</li>
            </ul>

            <hr />

            <h2>5. Does ANTS Platform Share Personal Information?</h2>
            <p>We may share personal information with:</p>
            <ul>
              <li>Affiliates</li>
              <li>Service providers</li>
              <li>Professional advisors</li>
              <li>Public authorities (as required by law)</li>
              <li>Partners/resellers (where requested or lawful)</li>
              <li>Event sponsors (where disclosed at registration)</li>
            </ul>
            <p>
              ANTS Platform does not sell personal information in the conventional sense. Depending on
              implementation of analytics or advertising technologies, certain activities may be
              considered &quot;sharing&quot; under applicable law.
            </p>

            <hr />

            <h2>6. Legal Basis for Processing (GDPR / UK GDPR)</h2>
            <p>Where applicable, we rely on:</p>
            <ul>
              <li>Contract necessity</li>
              <li>Legitimate interests</li>
              <li>Consent (where required)</li>
              <li>Legal obligations</li>
            </ul>
            <p>
              You may withdraw consent at any time by contacting{" "}
              <a
                href="mailto:privacy@agenticants.ai"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                privacy@agenticants.ai
              </a>
              .
            </p>

            <hr />

            <h2>7. Security Safeguards</h2>
            <p>
              We implement reasonable administrative, technical, and organizational measures designed
              to protect personal information against unauthorized access, alteration, disclosure, or
              destruction.
            </p>
            <p>
              However, no method of transmission or storage is completely secure. You are responsible
              for maintaining the confidentiality of login credentials used to access password-protected
              areas of our Websites.
            </p>

            <hr />

            <h2>8. Retention of Personal Data</h2>
            <p>
              We retain personal information as long as necessary to fulfill the purposes described in
              this Notice and to comply with legal, accounting, and reporting requirements.
            </p>
            <p>
              We may retain aggregated or de-identified data for longer periods where permitted by law.
            </p>

            <hr />

            <h2>9. International Transfers</h2>
            <p>
              ANTS Platform may transfer personal information to countries outside your home
              jurisdiction, including the United States. Where required, we implement appropriate
              safeguards such as Standard Contractual Clauses.
            </p>

            <hr />

            <h2>10. Individual Privacy Rights</h2>
            <p>Subject to applicable law, you may have rights to:</p>
            <ul>
              <li>Access, correct, or delete personal information</li>
              <li>Object to or restrict processing</li>
              <li>Request data portability</li>
              <li>Withdraw consent</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
            <p>
              If your employer is an ANTS Platform customer and your request relates to Customer Data
              processed on their behalf, you may need to contact your employer directly.
            </p>

            <h3>California Rights</h3>
            <p>
              California residents may have rights to know, correct, delete, and opt out of certain
              processing activities under CPRA.
            </p>
            <p>
              To exercise rights, contact{" "}
              <a
                href="mailto:privacy@agenticants.ai"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                privacy@agenticants.ai
              </a>
              . We may request information to verify your identity.
            </p>

            <hr />

            <h2>11. Updates to This Notice</h2>
            <p>
              We may update this Notice from time to time. The effective date above reflects the most
              recent revision.
            </p>

            <hr />

            <h2>Contact Us</h2>
            <p>
              <strong>Global Privacy Team</strong>
              <br />
              ANTS Platform, Inc.
              <br />
              Pleasanton, CA
              <br />
              Email:{" "}
              <a
                href="mailto:privacy@agenticants.ai"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                privacy@agenticants.ai
              </a>
            </p>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
