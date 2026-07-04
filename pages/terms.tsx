import Head from "next/head";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export default function TermsOfUse() {
  return (
    <>
      <Head>
        <title>Terms of Use – ANTS Platform</title>
        <meta
          name="description"
          content="ANTS Platform Terms of Use — the legal agreement governing your use of our website."
        />
        <link rel="canonical" href="https://agenticants.ai/terms" />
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
            <h1>Terms of Use</h1>

            <h2>Acceptance of Terms of Use Overview</h2>
            <p>
              The following terms and conditions, together with any referenced documents
              (collectively, the &quot;Terms of Use&quot;) are a legal agreement between you, your
              employees, agents, contractors, and any other entity on whose behalf you accept these
              Terms (collectively, &quot;you&quot; and &quot;your&quot;), and ANTS Platform, Inc.
              (&quot;ANTS Platform,&quot; &quot;we,&quot; &quot;us,&quot; and &quot;our&quot;). Except as
              otherwise provided herein, these Terms of Use apply to ANTS Platform&apos;s public websites,
              including without limitation agenticants.ai and any related public subdomains or pages
              (collectively, the &quot;Website&quot;).
            </p>
            <p>
              These Terms of Use form a binding contract between you and us when accepted by you. You
              accept these Terms of Use by accessing or using the Website. If you do not agree to
              these Terms of Use, you may not use the Website.
            </p>
            <p>
              This Website is offered and available only to users{" "}
              <strong>18 years of age or older</strong>. The individual accepting these Terms of Use
              represents that he or she is of legal age to form a binding contract with us and, to the
              extent accepting these Terms on behalf of an entity, has authority to represent and bind
              that entity. If you do not meet all these requirements, you must not access or use the
              Website.
            </p>
            <p>
              We may revise and update these Terms of Use from time to time in our sole discretion.
              You are expected to check this page periodically to take notice of any changes, as they
              are binding on you. All material changes apply prospectively only. Your continued use of
              the Website following the posting of revised Terms of Use means that you accept and agree
              to the changes.
            </p>
            <p>
              Personally identifiable information collected about you by this Website is treated in
              accordance with the{" "}
              <Link href="/privacy" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                Privacy Policy
              </Link>{" "}
              (the &quot;Privacy Policy&quot;), which is hereby incorporated into these Terms of Use
              by reference. If you do not agree to these Terms of Use or the Privacy Policy, you must
              exit the Website.
            </p>

            <hr />

            <h2>Access</h2>
            <p>
              We reserve the right to terminate, modify, or discontinue the Website, including any
              content, in whole or in part, at any time in our sole discretion, without notice. We
              will not be liable if, for any reason, all or any part of the Website is unavailable at
              any time or for any period.
            </p>

            <hr />

            <h2>Accounts</h2>
            <p>
              To access portions of the Website or certain resources, you may be asked to provide
              registration details or other information. If you choose, or you are provided with, a
              username, password, API token, access key, or other credential as part of our security
              procedures, you must treat such information as confidential and must not disclose it to
              any third party.
            </p>
            <p>
              You agree that you are solely responsible for all activities conducted through your
              account. You agree to immediately notify ANTS Platform of any unauthorized use of your
              credentials or any other breach of security. ANTS Platform has the right to disable any
              username, password, or credentials at any time for any reason, including if, in our sole
              discretion, we believe you have failed to comply with any provision of these Terms of
              Use.
            </p>

            <hr />

            <h2>ANTS Platform Products and Services</h2>
            <p>
              The <strong>Website</strong> does <strong>not</strong> include the ANTS Platform enterprise
              products or services (including the ANTS Platform AI Governance &amp; Observability
              platform, dashboards, APIs, integrations, or hosted services) (collectively, the
              &quot;Platform&quot;), and these Terms of Use do not govern the use or provision of any
              ANTS Platform Platform features, whether on a free, trial, beta, or paid basis.
            </p>
            <p>
              If you initiate trials or access Platform functionality through the Website, such access
              is governed by separate terms (including any subscription agreement, order form, or
              platform terms) provided to you in connection with the Platform (collectively, the
              &quot;Platform Terms&quot;), not these Terms of Use.
            </p>

            <hr />

            <h2>Use of the Website</h2>

            <h3>Posting and User Content</h3>
            <p>
              You and other third-party users may be permitted to post, submit, contribute, publish,
              display, make available, or transmit to others (collectively, &quot;post&quot;)
              information, data, or other content through the Website, including without limitation
              forms, comments, support requests, files, code snippets, API keys, URLs, scripts,
              webhooks, or other materials (collectively, &quot;User Content&quot;).
            </p>
            <p>
              Unless otherwise expressly provided, User Content is considered non-confidential and
              non-proprietary. You hereby grant to ANTS Platform a perpetual, irrevocable, royalty-free,
              fully paid, sublicensable, transferable, non-exclusive, worldwide license to copy,
              distribute, modify, make derivative works of, publicly display, publicly perform, make,
              use, translate, and disclose to third parties any User Content you post for any purpose.
            </p>
            <p>
              We are under no obligation to post or use any User Content and reserve the right to edit
              or remove User Content in our sole discretion. You remain wholly responsible for all
              User Content you submit and any consequences thereof. ANTS Platform shall have no
              liability for User Content or its use by you or any third party.
            </p>
            <p>
              You represent and warrant that you own, or have the necessary rights and permissions to
              use, the User Content you submit for the purpose for which you submit it.
            </p>

            <h3>Linking to the Website</h3>
            <p>
              You may link to our homepage, provided you do so in a way that is fair and legal and
              does not damage, or take advantage of, our reputation. You must not establish a link in
              a manner suggesting any association, approval, or endorsement by ANTS Platform where none
              exists.
            </p>
            <p>
              You may not link to any other page of the Website without our express written
              permission. We reserve the right to withdraw linking permission without notice. You must
              not establish a link from any website you do not own or control. You agree to cooperate
              with us in stopping any unauthorized framing or linking.
            </p>

            <hr />

            <h2>Acceptable Use</h2>
            <p>
              You agree to comply with the following code of conduct in your use of the Website:
            </p>
            <ul>
              <li>Be polite and courteous.</li>
              <li>
                Respect your audience. Posts should not upset, annoy, threaten, harass, abuse, or
                embarrass other users.
              </li>
              <li>
                User Content may not include defamatory, obscene, indecent, abusive, offensive,
                harassing, violent, hateful, inflammatory, or otherwise objectionable material.
              </li>
              <li>
                Healthy discussions are encouraged. Argue facts, not personalities or personal beliefs.
              </li>
              <li>Be accountable for your actions and correct mistakes.</li>
            </ul>

            <hr />

            <h2>Prohibited Uses</h2>
            <p>You agree not to access or use the Website in any manner:</p>
            <ul>
              <li>
                That violates any applicable law or regulation, including export control and sanctions
                laws.
              </li>
              <li>
                That violates the rights of any person or entity, including privacy/publicity rights
                or IP rights.
              </li>
              <li>
                To transmit or introduce offensive materials including discrimination based on
                protected characteristics.
              </li>
              <li>
                To monitor or attempt to gain unauthorized access to accounts, devices, systems, or
                networks not owned by you or without authorization, including phishing, password theft,
                scraping, spidering, and harvesting.
              </li>
              <li>
                That is false, deceptive, misleading, or fraudulent, including impersonation or
                misrepresenting affiliation.
              </li>
              <li>
                To use or introduce non-public sensitive or personally identifiable information except
                as necessary and in connection with an authorized transaction.
              </li>
              <li>
                For recruiting, advertising, solicitation, or commercial activities without
                ANTS Platform&apos;s express written consent, including spam and promotions.
              </li>
              <li>
                To monitor or copy Website materials for unauthorized purposes or use automated means
                (bots, spiders) to access the Website.
              </li>
              <li>
                That may have a detrimental effect on the Website&apos;s function, user interaction, or
                security, including unauthorized security testing, scanning, probing, or penetration
                testing without express written authorization.
              </li>
              <li>
                To transmit or introduce malicious code (e.g., spyware, viruses, Trojan horses, worms,
                logic bombs) or to engage in denial of service attacks.
              </li>
            </ul>

            <hr />

            <h2>Third-Party Content, Links, and Materials</h2>
            <p>
              The Website may include content, materials, and links to third-party websites or
              services. Such references are provided for informational purposes only and do not
              constitute an endorsement or recommendation.
            </p>
            <p>
              We do not control third-party websites and make no warranties regarding third-party
              content, including accuracy, reliability, completeness, or security. Your access and use
              of any third-party site is at your own risk and subject to the third party&apos;s terms
              and policies.
            </p>

            <hr />

            <h2>Taxes, Payment Information, and Third-Party Fees (Website Purchases)</h2>
            <p>
              For purchases made through the Website (if any), you agree to pay applicable fees,
              taxes, and third-party fees (e.g., mobile carrier, data plan, credit card, foreign
              transaction fees). Payments are in USD unless otherwise stated. You authorize us to
              share necessary information with third-party payment processors to process transactions
              and store payment methods for billing.
            </p>

            <hr />

            <h2>Intellectual Property</h2>

            <h3>Website</h3>
            <p>
              The Website in its entirety is owned by ANTS Platform or its licensors and is protected by
              U.S. and international laws regarding copyrights, patents, trademarks, trade secrets,
              and other proprietary rights.
            </p>
            <p>
              You are permitted to use the Website only for legitimate business purposes related to
              your role as a current or prospective customer, developer, partner, supplier, or
              distributor. You shall not copy, modify, create derivative works of, publicly display,
              republish, download, store, or transmit Website content without ANTS Platform&apos;s express
              prior written consent except as expressly permitted by these Terms of Use.
            </p>
            <p>
              No rights are granted to you with respect to any content beyond a limited, personal,
              non-exclusive license to reproduce content as necessary to display the content on the
              device you use to interact with the Website.
            </p>

            <h3>Trademarks</h3>
            <p>
              The Website includes marks and trademarks that belong to us, including without
              limitation <strong>ANTS Platform</strong>, the ANTS Platform logo, and other ANTS Platform
              marks. Other names, logos, and product names may be trademarks of their respective
              owners.
            </p>

            <h3>Restrictions</h3>
            <p>
              There are no implied licenses under these Terms of Use. ANTS Platform reserves all rights
              not expressly granted.
            </p>

            <hr />

            <h2>Monitoring, Enforcement, and Feedback</h2>
            <p>ANTS Platform may:</p>
            <ul>
              <li>
                Remove or refuse to post User Content and/or terminate your access for any reason or
                no reason, including for violations of these Terms of Use or the Privacy Policy.
              </li>
              <li>
                Disclose your identity to a third party who claims your posted material violates their
                rights.
              </li>
              <li>
                Take appropriate legal action, including referral to law enforcement, for illegal or
                unauthorized use.
              </li>
            </ul>

            <h3>Feedback &amp; Suggestions</h3>
            <p>
              You grant ANTS Platform a perpetual, irrevocable, royalty-free, fully paid, sublicensable,
              transferable, non-exclusive, worldwide license to make, use, sell, offer for sale,
              import, or otherwise use and commercially exploit for any purpose any feedback, comments,
              suggestions, communications, or requests for improvements relating to the Website or the
              Platform.
            </p>

            <hr />

            <h2>Legal Considerations</h2>

            <h3>AI Governance and Compliance Disclaimer</h3>
            <p>
              ANTS Platform provides monitoring, governance, and observability capabilities intended to
              support customer oversight of AI systems. ANTS Platform does not operate customer AI
              systems, does not make decisions on behalf of customers, and does not guarantee
              compliance outcomes. Customers are solely responsible for the design, deployment, and
              operation of their AI systems and for compliance with applicable laws (including, without
              limitation, EU AI Act, GDPR, and other regulations).
            </p>

            <h3>Disclaimer of Warranties</h3>
            <p>
              YOUR USE OF THE WEBSITE IS AT YOUR OWN RISK. THE WEBSITE IS PROVIDED &quot;AS IS&quot;
              AND &quot;AS AVAILABLE,&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED.
              ANTS PLATFORM DISCLAIMS ALL WARRANTIES, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS
              FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>
            <p>
              WE DO NOT WARRANT THAT THE WEBSITE WILL BE ERROR-FREE OR UNINTERRUPTED, THAT DEFECTS
              WILL BE CORRECTED, OR THAT THE WEBSITE OR SERVERS ARE FREE OF VIRUSES OR HARMFUL
              COMPONENTS.
            </p>
            <p>
              This does not affect warranties that cannot be excluded or limited under applicable law.
            </p>
            <p>
              You are responsible for implementing sufficient procedures and checkpoints to satisfy
              your requirements for anti-virus protection and accuracy of data input/output and for
              maintaining a means external to our site for reconstructing any lost data. ANTS PLATFORM
              WILL NOT BE LIABLE FOR ANY LOSS OR DAMAGE CAUSED BY DISTRIBUTED DENIAL-OF-SERVICE
              ATTACKS, VIRUSES, OR OTHER HARMFUL MATERIALS ARISING FROM YOUR USE OF THE WEBSITE OR
              DOWNLOADING OF MATERIALS FROM IT OR LINKED SITES.
            </p>

            <h3>Forward-Looking Statements</h3>
            <p>
              The Website may contain forward-looking statements based on current expectations. Such
              statements are not guarantees and are subject to risks and uncertainties. ANTS Platform
              assumes no obligation to update such statements and they are current only as of the date
              made.
            </p>

            <h3>Limitation of Liability; Indemnity</h3>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT WILL ANTS PLATFORM OR ITS AFFILIATES,
              LICENSORS, SERVICE PROVIDERS, EMPLOYEES, OFFICERS, OR DIRECTORS BE LIABLE FOR DAMAGES OF
              ANY KIND ARISING OUT OF OR IN CONNECTION WITH YOUR USE OR INABILITY TO USE THE WEBSITE,
              INCLUDING INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.
            </p>
            <p>
              You agree to indemnify, defend, and hold harmless ANTS Platform and its affiliates and
              their officers, directors, employees, and agents from any claim, loss, damage,
              settlement, cost, or expense (including attorneys&apos; fees) arising from or related to
              User Content you submit or your misuse of the Website.
            </p>

            <hr />

            <h2>Regional Legal Considerations; Export Restrictions</h2>
            <p>
              ANTS Platform is based in California, United States. The Website may be accessed from
              jurisdictions worldwide. Access may not be legal by certain persons or in certain
              jurisdictions. If you access the Website from outside the United States, you do so on
              your own initiative and are responsible for compliance with applicable local laws.
            </p>
            <p>
              You may not access, download, use, or export any Website materials in violation of U.S.
              export laws or regulations or other applicable export/import laws. You represent and
              warrant that you are not located in, and will not access the Website from, any country or
              region subject to U.S. sanctions or comprehensive embargoes, and that you are not a
              prohibited or restricted party under applicable sanctions lists.
            </p>

            <hr />

            <h2>Governing Law and Jurisdiction</h2>
            <p>
              These Terms of Use and any dispute arising out of or related to them shall be governed
              by the internal laws of the State of California, without giving effect to conflict of
              laws rules.
            </p>
            <p>
              The sole and exclusive jurisdiction and venue for actions arising under these Terms shall
              be the state and federal courts located in <strong>Alameda County, California</strong>,
              and the parties consent to personal jurisdiction therein.
            </p>

            <hr />

            <h2>Entire Agreement</h2>
            <p>
              These Terms of Use and the Privacy Policy constitute the sole and entire agreement
              between you and ANTS Platform with respect to the Website and supersede all prior and
              contemporaneous understandings, agreements, representations, and warranties with respect
              to the Website.
            </p>
            <p>
              For avoidance of doubt, these Terms of Use do not supersede any Platform Terms governing
              the ANTS Platform Platform or any separate agreement under which you have rights to access
              or use ANTS Platform products or services.
            </p>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
