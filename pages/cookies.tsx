import Head from "next/head";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export default function CookiesPolicy() {
  return (
    <>
      <Head>
        <title>Cookie Policy – ANTS Platform</title>
        <meta
          name="description"
          content="ANTS Platform Cookie Policy — learn about the cookies and similar technologies we use on our websites."
        />
        <link rel="canonical" href="https://agenticants.ai/cookies" />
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
            <h1>ANTS Platform Cookie Policy</h1>
            <p className="text-muted-foreground text-sm">
              <strong>Last Updated:</strong> March 2026
            </p>

            <p>
              This Cookie Policy (&quot;Policy&quot;) outlines the general practices and types of
              cookies and similar technologies that ANTS Platform, Inc. (&quot;ANTS Platform,&quot;
              &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) may use to improve our services and
              enhance your experience when visiting our websites.
            </p>
            <p>
              Capitalized terms not defined here have the meanings assigned in our{" "}
              <Link href="/privacy" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                Global Privacy Notice
              </Link>
              .
            </p>

            <hr />

            <h2>1. Use of Cookies</h2>
            <p>
              Our websites use cookies and similar technologies (collectively, &quot;cookies&quot;) to
              deliver a secure, reliable, and personalized experience. Cookies enable core site
              functionality, remember user preferences, and help us analyze site usage and performance.
            </p>
            <p>For example, we may use cookies to:</p>
            <ul>
              <li>Remember your preferred language or region</li>
              <li>Recognize return visitors</li>
              <li>Understand how users interact with our website</li>
              <li>Improve usability and performance</li>
              <li>Provide content relevant to your interests</li>
            </ul>
            <p>
              Cookies are small pieces of data stored in your browser when you visit a website. They
              may be first-party (set by ANTS Platform) or third-party (set by service providers or
              partners).
            </p>

            <hr />

            <h2>2. Types of Cookies We Use</h2>

            <h3>a. Strictly Necessary Cookies</h3>
            <p>
              These cookies are essential for the operation of our websites. They enable core functions
              such as:
            </p>
            <ul>
              <li>Page navigation</li>
              <li>Access to secure areas</li>
              <li>Session management</li>
              <li>Fraud prevention and security monitoring</li>
              <li>Managing consent preferences</li>
            </ul>
            <p>
              These cookies cannot be disabled because they are required for the website to function
              properly.
            </p>
            <p>Examples may include:</p>
            <ul>
              <li>Security and bot-detection cookies</li>
              <li>Load balancing cookies</li>
              <li>Authentication and session cookies</li>
            </ul>

            <h3>b. Functional Cookies</h3>
            <p>
              Functional cookies remember the choices you make — such as language or region — to
              provide enhanced and personalized features.
            </p>
            <p>If disabled, some features of the website may not function properly.</p>

            <h3>c. Performance and Analytics Cookies</h3>
            <p>
              Performance cookies collect information about how visitors use our websites. This helps
              us:
            </p>
            <ul>
              <li>Analyze traffic patterns</li>
              <li>Understand feature usage</li>
              <li>Diagnose technical issues</li>
              <li>Improve overall performance</li>
            </ul>
            <p>We may use analytics tools such as:</p>
            <ul>
              <li>Google Analytics</li>
              <li>Google Tag Manager</li>
              <li>Marketing attribution tools</li>
              <li>CRM-based tracking technologies</li>
            </ul>
            <p>
              These tools may collect information such as IP address, browser type, device
              information, pages visited, and time spent on pages.
            </p>
            <p>
              We may also use tracking technologies in marketing emails to measure engagement (e.g.,
              open rates and clicks). You can block tracking pixels by disabling image loading in your
              email client.
            </p>

            <h3>d. Targeting and Advertising Cookies</h3>
            <p>
              Targeting cookies may be set by advertising or marketing partners to:
            </p>
            <ul>
              <li>Deliver relevant ads on third-party platforms</li>
              <li>Measure campaign effectiveness</li>
              <li>Build audience segments</li>
            </ul>
            <p>
              ANTS Platform does <strong>not sell personal information in the conventional sense</strong>.
              However, certain advertising or analytics activities may be considered &quot;sharing&quot;
              under laws such as the California Consumer Privacy Act (CCPA/CPRA), depending on
              implementation.
            </p>
            <p>Advertising and marketing platforms we may work with include:</p>
            <ul>
              <li>Google Ads</li>
              <li>LinkedIn Ads / Insight Tag</li>
              <li>Meta (Facebook) Pixel</li>
              <li>Bing Ads</li>
              <li>Marketing automation tools</li>
              <li>Attribution platforms</li>
            </ul>
            <p>You can manage advertising preferences through:</p>
            <ul>
              <li>Browser settings</li>
              <li>
                Platform opt-out tools (e.g., Google Ad Settings, LinkedIn Ad Preferences)
              </li>
              <li>
                The &quot;Your Privacy Choices&quot; or &quot;Cookie Preferences&quot; link available
                in our website footer (if enabled)
              </li>
            </ul>

            <hr />

            <h2>3. Managing Cookies</h2>
            <p>
              Most browsers accept cookies by default. You can control or delete cookies through your
              browser settings.
            </p>
            <p>You may:</p>
            <ul>
              <li>Block cookies</li>
              <li>Delete existing cookies</li>
              <li>Configure alerts when cookies are set</li>
            </ul>
            <p>Please note that disabling certain cookies may:</p>
            <ul>
              <li>Affect session functionality</li>
              <li>Limit website features</li>
              <li>Degrade performance</li>
              <li>Prevent personalization</li>
            </ul>
            <p>For more information, refer to your browser&apos;s help documentation.</p>
            <p>
              If you are located in the European Economic Area (EEA), United Kingdom, or other
              regions where consent is required for non-essential cookies, you may manage your
              preferences through the cookie consent banner displayed on our website.
            </p>

            <hr />

            <h2>4. Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in our practices
              or applicable laws. The &quot;Last Updated&quot; date indicates the most recent revision.
            </p>

            <hr />

            <h2>5. Contact Us</h2>
            <p>
              If you have questions about this Cookie Policy or our use of cookies, please contact:
            </p>
            <p>
              <strong>ANTS Platform, Inc.</strong>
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
