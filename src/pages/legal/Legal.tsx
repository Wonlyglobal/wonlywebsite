import { SiteHeader, SiteFooter, CtaBand, GOLD, CHAMP, MUTED, DARK, eyebrow, Reveal } from "@/lib/site-ui";
import { useSeo } from "@/lib/seo";

const UPDATED = "27 July 2026";

type Block = { h: string; ps?: string[]; li?: string[] };

/** Shared legal-page shell: dark hero + white prose card, matching the site style. */
function LegalPage({ eb, title, intro, blocks, dateLabel = `Last updated: ${UPDATED}` }: { eb: string; title: string; intro: string; blocks: Block[]; dateLabel?: string }) {
  return (
    <div className="min-w-[320px] bg-[#F5F1EA] text-[#221F20]">
      <SiteHeader />

      {/* Hero */}
      <section className="text-white px-[6vw] pt-[150px] pb-[70px]" style={{ background: "radial-gradient(120% 100% at 78% 15%, #2a2627 0%, #0d0d0d 72%)" }}>
        <Reveal className="max-w-[1000px] mx-auto">
          <div className={eyebrow} style={{ color: CHAMP }}>{eb}</div>
          <h1 className="mt-4 font-light leading-[1.05] tracking-[-1px] text-[clamp(32px,5vw,58px)]">{title}</h1>
          <p className="mt-5 max-w-[640px] text-[15px] leading-[1.75]" style={{ color: "rgba(245,241,234,0.72)" }}>{intro}</p>
          <p className="mt-4 text-[12px] tracking-[0.06em]" style={{ color: "rgba(245,241,234,0.45)" }}>{dateLabel}</p>
        </Reveal>
      </section>

      {/* Body */}
      <section>
        <div className="max-w-[860px] mx-auto px-[6vw] py-[70px]">
          {blocks.map((b, i) => (
            <Reveal key={b.h} className={i === 0 ? "" : "mt-10"}>
              <h2 className="font-semibold leading-[1.25] text-[clamp(19px,2.2vw,24px)]">{b.h}</h2>
              {b.ps?.map((p, j) => (
                <p key={j} className="mt-3 text-[15px] leading-[1.8]" style={{ color: MUTED }}>{p}</p>
              ))}
              {b.li && (
                <ul className="mt-3 flex flex-col gap-2">
                  {b.li.map((x) => (
                    <li key={x} className="text-[14.5px] leading-[1.7] pl-[24px] relative" style={{ color: MUTED }}>
                      <span style={{ position: "absolute", left: 0, color: GOLD, fontWeight: 700 }}>·</span>{x}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}

          <Reveal className="mt-12 pt-8 border-t" >
            <p className="text-[14px] leading-[1.8]" style={{ color: DARK }}>
              Questions about this page? Contact us at{" "}
              <a href="mailto:inquiry@wonlyglobal.com" style={{ color: GOLD, fontWeight: 600 }}>inquiry@wonlyglobal.com</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand eyebrowText="Work With WONLY" title="Partner With a Global Smart-Security Manufacturer" sub="Distributor, project or OEM/ODM enquiry — our team replies within 24 hours." />
      <SiteFooter />
    </div>
  );
}

export function Privacy() {
  useSeo({
    title: "Privacy Policy | WONLY",
    description: "How WONLY handles information submitted through its website enquiry forms and Meta Instant Forms.",
    path: "/privacy",
    localized: false,
  });

  return (
    <LegalPage
      eb="Legal"
      title="Privacy Policy"
      dateLabel="Last updated: 4 November 2026"
      intro="This Privacy Policy explains how WONLY handles information when you visit our website, submit an enquiry, contact our team, or provide information through a Meta Instant Form."
      blocks={[
        { h: "1. Who We Are", ps: [
          "This website is operated for WONLY by 浙江王力门业有限公司. Its registered address is 浙江省金华市武义县武义五金机械工业区, 321200 (Wuyi Hardware and Machinery Industrial Zone, Wuyi County, Jinhua, Zhejiang, China).",
          "For a privacy question or request, contact inquiry@wonlyglobal.com.",
        ] },
        { h: "2. Information We Collect", ps: [
          "Website enquiries: depending on the form and fields you complete, information may include your name, company, job title, country or region, email address, phone number, business type, estimated order volume, target timeline, products of interest, and message.",
          "Meta Instant Forms: if you submit an Instant Form, WONLY may receive the information requested in that form, such as your name, email, company, business type, purchasing country, and estimated quantity.",
          "Website measurement: the site uses Google Analytics 4 and Microsoft Clarity, with Google Tag Manager. These tools may process technical and usage information such as pages viewed, referring page, browser and device details, approximate location, and interactions. The site also creates a random session reference in session storage and records enquiry-path events such as CTA clicks and form opens, starts, submissions, errors, and abandonments. Tags configured inside Google Tag Manager may also collect information as described in their notices.",
        ] },
        { h: "3. How We Use Your Information", li: [
          "To respond to your enquiry and provide the product, quotation, availability, or logistics information you request, including information about the N9516 steel door when that is the subject of your enquiry.",
          "To route, review, and follow up on business enquiries submitted through the website or Meta Instant Forms.",
          "To understand website and enquiry-form performance, and to operate and protect the website.",
        ] },
        { h: "4. Cookies & Similar Technologies", ps: [
          "Google Analytics, Microsoft Clarity, and tags delivered through Google Tag Manager may use cookies or similar technologies. The website also uses browser session storage for an anonymous enquiry-journey reference.",
          "You can use your browser settings to block or remove cookies and clear site storage. Blocking these technologies may affect analytics or some site features. Provider-specific controls may also be available from the relevant provider.",
        ] },
        { h: "5. How We Share Information", ps: [
          "Website form submissions are sent to Web3Forms for processing and delivery. The website may also save successful submissions in a Supabase database for enquiry management when that service is configured. Google Analytics, Google Tag Manager, and Microsoft Clarity receive measurement data described in this policy. Meta processes information when you use a Meta Instant Form and may provide submitted lead details to WONLY according to the form and account settings.",
          "These service providers process information under their own terms and privacy notices. Information may also be disclosed when required by law or to address security, fraud, or legal claims.",
        ] },
        { h: "6. Data Retention", ps: [
          "We retain enquiry information for the period needed to respond to and manage the enquiry and to meet applicable recordkeeping requirements. Service providers may retain measurement data under their own settings and policies.",
        ] },
        { h: "7. Your Rights", ps: [
          "Depending on the law that applies to you, you may be able to request access to, correction of, or deletion of information you provided, or object to or limit certain uses. Contact inquiry@wonlyglobal.com and identify the enquiry and the request you are making. We will review and respond as required by applicable law. Meta and analytics providers may offer separate controls for information they process directly.",
        ] },
        { h: "8. International Processing", ps: [
          "Our service providers may process or access information in countries other than your own. We handle such processing in accordance with applicable law. Specific storage locations and transfer mechanisms depend on the provider and service configuration.",
        ] },
        { h: "9. Children's Privacy", ps: [
          "The website and enquiry forms are intended for business enquiries, not for children. If you believe a child has submitted personal information to WONLY, contact inquiry@wonlyglobal.com.",
        ] },
        { h: "10. Changes to This Policy", ps: [
          "WONLY may revise this policy when its data practices or legal requirements change. The updated version and date will be posted on this page.",
        ] },
      ]}
    />
  );
}

export function Terms() {
  useSeo({
    title: "Terms of Service | WONLY",
    description: "The terms governing your use of the WONLY website (wonlyglobal.com), including intellectual property, product information and liability.",
    path: "/terms",
    localized: false,
  });

  return (
    <LegalPage
      eb="Legal"
      title="Terms of Service"
      intro="These Terms of Service govern your access to and use of the WONLY website at wonlyglobal.com. By using this website, you agree to these terms."
      blocks={[
        { h: "1. Acceptance of Terms", ps: [
          "By accessing or using wonlyglobal.com, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree, please do not use this website.",
        ] },
        { h: "2. About This Website", ps: [
          "This website is an informational and business platform operated by WONLY, presenting our security doors, smart locks, smart windows and whole-house smart-security systems to distributors, projects and partners worldwide. It is not an online store, and submitting an enquiry does not create a binding contract.",
        ] },
        { h: "3. Use of the Website", li: [
          "You may use this website for lawful, informational and legitimate business purposes only.",
          "You agree not to misuse the website, interfere with its operation or security, attempt unauthorised access, or use automated means to extract content without permission.",
          "You are responsible for the accuracy of any information you submit through our forms.",
        ] },
        { h: "4. Intellectual Property", ps: [
          "All content on this website — including text, images, product designs, logos, trademarks and layout — is owned by WONLY or its licensors and is protected by intellectual-property laws. \"WONLY\" and related marks are trademarks of the company.",
          "You may not reproduce, distribute, modify or use any content for commercial purposes without our prior written consent.",
        ] },
        { h: "5. Product Information", ps: [
          "Product specifications, images, certifications and availability are provided for general information and may be updated or improved without notice. Colours, finishes and technical details may vary from those shown. Please confirm current specifications with our team before making any decision.",
        ] },
        { h: "6. Enquiries & Communications", ps: [
          "When you submit an enquiry, you consent to us contacting you in response. No sale, quotation or supply agreement is formed until confirmed separately in writing by WONLY.",
        ] },
        { h: "7. Third-Party Links", ps: [
          "This website may contain links to third-party websites or services that we do not control. We are not responsible for their content, policies or practices, and links do not imply endorsement.",
        ] },
        { h: "8. Disclaimer of Warranties", ps: [
          "This website is provided on an \"as is\" and \"as available\" basis. To the fullest extent permitted by law, WONLY makes no warranties, express or implied, regarding the website's accuracy, reliability or availability, and disclaims all implied warranties.",
        ] },
        { h: "9. Limitation of Liability", ps: [
          "To the fullest extent permitted by law, WONLY shall not be liable for any indirect, incidental or consequential damages arising from your use of, or inability to use, this website or its content.",
        ] },
        { h: "10. Changes to These Terms", ps: [
          "We may revise these Terms of Service at any time. Changes take effect when posted on this page with an updated \"Last updated\" date. Your continued use of the website constitutes acceptance of the revised terms.",
        ] },
        { h: "11. Governing Law", ps: [
          "These terms are governed by the laws of the People's Republic of China, without regard to conflict-of-law principles, unless otherwise required by the mandatory law of your country of residence.",
        ] },
      ]}
    />
  );
}
