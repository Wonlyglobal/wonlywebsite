import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { useSeo, SITE_URL } from "@/lib/seo";
import { SiteHeader, SiteFooter, CtaBand, Reveal, GOLD, GOLD_DEEP, DARK, MUTED, CHAMP, CHAMP_BG, eyebrow, h2cls } from "@/lib/site-ui";
import { trackEvent } from "@/lib/analytics";
import { useQuoteStore } from "@/lib/site-ui";
import procurement from "./content/settings/procurement.json";

type PageKey =
  | "security-door-manufacturer"
  | "smart-door-manufacturer"
  | "smart-lock-oem-odm"
  | "acoustic-stc-entrance-doors"
  | "coastal-corrosion-resistant-security-doors"
  | "commercial-steel-security-doors"
  | "cast-aluminium-security-doors"
  | "fire-rated-security-doors"
  | "hotel-security-doors"
  | "villa-security-doors"
  | "saudi-arabia-security-doors"
  | "uae-security-doors";

type PageData = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  image: string;
  imageCaption?: string;
  imageFit?: "contain";
  audience: string;
  overviewTitle: string;
  overview: string[];
  requirements: [string, string][];
  process: [string, string][];
  faq: [string, string][];
  related: [string, string][];
  evidence?: [string, string][];
  ctaSubject?: string;
};

const PAGES: Record<PageKey, PageData> = {
  "security-door-manufacturer": {
    path: "/security-door-manufacturer",
    title: "Security Door Manufacturer & OEM Supplier | WONLY",
    description: "Source steel, cast-aluminium and fire-rated security doors from WONLY for distribution, residential and commercial projects with OEM/ODM support.",
    eyebrow: "Manufacturer & OEM",
    h1: "Security Door Manufacturer for Global Projects",
    lead: "Work directly with a security door manufacturer covering engineered doorsets, custom finishes, smart-lock integration, project documentation and export delivery.",
    image: "/images/factory-2.webp",
    audience: "For distributors, developers, contractors, architects and private-label brands",
    overviewTitle: "A Manufacturing Partner From Specification to Delivery",
    overview: [
      "WONLY manufactures security doors for residential, hospitality, commercial and institutional projects. The range covers steel and cast-aluminium entrance doors, fire-rated configurations, smart doors and coordinated lock options.",
      "For project and OEM enquiries, the useful starting point is a complete brief: destination market, opening schedule, quantity, performance target, finish, hardware and delivery plan. Our team then identifies the applicable configuration and evidence instead of offering an unverified generic claim.",
    ],
    requirements: [
      ["Door schedule", "Provide quantities, finished openings, handing, wall conditions and required delivery batches."],
      ["Security target", "Define the required anti-burglary performance, locking points and evidence for the destination market."],
      ["Fire and acoustic needs", "State the applicable standard, rated duration and acoustic target for the complete doorset."],
      ["Finish and branding", "Confirm colour, surface, handle, packaging and private-label requirements before sampling."],
      ["Smart-lock integration", "Coordinate cut-outs, wiring, credentials, backup access and commissioning responsibility early."],
      ["Export delivery", "Align documentation, inspection, packaging, Incoterm, port and site receiving constraints."],
    ],
    process: [["01", "Send the market, opening schedule, quantity and performance requirements."], ["02", "Review the proposed doorset, drawings, compliance scope and commercial options."], ["03", "Approve samples, finishes and a reference specification before batch production."], ["04", "Inspect, package and deliver with installation and handover documentation."]],
    faq: [["Does WONLY support OEM and private-label security doors?", "Yes. Branding, finish, configuration and packaging can be reviewed against production, certification and minimum-order requirements."], ["Which security door types can be supplied?", "The portfolio includes steel and cast-aluminium security doors, smart doors, fire-rated project doors and application-specific entrance solutions."], ["What is needed for a project quotation?", "Send destination, quantities, opening sizes, performance targets, finish, lock and delivery schedule so the correct configuration can be assessed."]],
    related: [["Security Door Range", "/products/security-doors"], ["EN 1627 RC2 vs RC3 vs RC4 Door Classes", "/insights/en-1627-rc2-rc3-rc4-security-door-grades"], ["Lock Core vs Cylinder Comparison", "/insights/cylindrical-lock-core-vs-standard-cylinder"], ["Commercial Steel Security Doors", "/solutions/commercial-steel-security-doors"], ["Fire-Rated Security Doors", "/products/security-doors/fire-rated"]],
    evidence: [["Factory audit trail", "Review controlled drawings, material records, inspection checkpoints and corrective-action evidence before approval."], ["Configuration-specific reports", "Match every certificate or test report to the proposed leaf, frame, hardware, size and installation method."], ["Golden sample control", "Approve a signed reference sample and change-control process before batch production."], ["Export handover pack", "Define drawings, labels, packing lists, installation guidance, spare parts and inspection records required at delivery."]],
    ctaSubject: "Security door project specification review",
  },
  "smart-door-manufacturer": {
    path: "/smart-door-manufacturer",
    title: "Smart Door Manufacturer for Projects & Distribution | WONLY",
    description: "Source integrated smart doors with biometric entry, sensing, automatic opening and project engineering from WONLY, a global smart door manufacturer.",
    eyebrow: "Integrated Smart Entry",
    h1: "Smart Door Manufacturer for Connected Entrances",
    lead: "Specify the door, lock, sensors, power, emergency access and whole-home connectivity as one coordinated entrance system.",
    image: "/images/catalog-2026/x50.webp",
    audience: "For smart-home brands, distributors, developers and premium residential projects",
    overviewTitle: "Smart Entry Works Best as One Engineered System",
    overview: ["A smart door is more than a conventional leaf fitted with an electronic lock. Structure, sensing distance, motorised opening, anti-pinch protection, power backup, network behaviour and mechanical emergency access must work together.", "WONLY supports integrated product selection and OEM/ODM review across multiple smart-door levels, helping buyers match functionality, user experience and service responsibility to the intended market."],
    requirements: [["User journey", "Define who enters, credential preferences, accessibility needs and expected hands-free behaviour."], ["Door construction", "Coordinate leaf weight, frame, hinges, threshold, seals and opening direction with automation."], ["Access methods", "Select face, fingerprint, palm-vein, PIN, card, app and mechanical backup based on risk."], ["Power and connectivity", "Confirm mains supply, batteries, backup operation, Wi-Fi or ecosystem integration."], ["Safety", "Review obstacle sensing, anti-pinch clearances, emergency release and manual operation."], ["Service model", "Agree commissioning, app ownership, software support, spare parts and local maintenance."],
    ],
    process: [["01", "Share the target market, entrance scenario, quantities and required smart functions."], ["02", "Select a platform and confirm the door, lock, sensor, power and integration boundary."], ["03", "Approve a working sample or reference unit, finish and user-flow tests."], ["04", "Plan batch production, commissioning materials, spares and after-sales handover."]],
    faq: [["Can WONLY supply a complete smart door rather than only a lock?", "Yes. WONLY coordinates the physical doorset and smart-entry functions as one product platform."], ["Are OEM/ODM smart-door programmes available?", "OEM/ODM options can be reviewed for branding, finish, feature configuration, packaging and market requirements."], ["How is access retained during a power or network failure?", "The specified configuration should include documented battery, backup-power and mechanical emergency-access paths."]],
    related: [["Smart Door 5.0", "/products/smart-doors/5-0"], ["Security Door Range", "/products/security-doors"], ["Whole-House Intelligence", "/products/whole-house"]],
    evidence: [["Working reference unit", "Validate recognition, sensing, automatic opening, obstacle response and emergency access on a representative unit."], ["Power-failure plan", "Document battery endurance, backup supply, manual release and mechanical-entry behaviour."], ["Integration boundary", "Record which party owns the app, cloud service, API, commissioning, updates and local technical support."], ["Lifecycle support", "Confirm replaceable modules, diagnostics, spare parts, warranty boundaries and field-service instructions."]],
    ctaSubject: "Smart door system and integration review",
  },
  "smart-lock-oem-odm": {
    path: "/smart-lock-oem-odm",
    title: "Smart Lock OEM & ODM Manufacturer | WONLY",
    description: "Build a private-label fingerprint, face or palm-vein smart lock range with WONLY OEM/ODM engineering, sampling, production and export support.",
    eyebrow: "Private Label Programme",
    h1: "Smart Lock OEM & ODM Manufacturing",
    lead: "Develop a market-ready smart-lock line with verified hardware, biometric options, branding, packaging and scalable production support.",
    image: "/images/lock-s80.webp",
    audience: "For lock brands, door manufacturers, distributors, developers and system integrators",
    overviewTitle: "Define the Market Before Selecting the Lock",
    overview: ["A reliable OEM/ODM programme starts with the door type, target price band, user flow, climate, credentials, connectivity and local service model—not a cosmetic logo change at the end.", "WONLY reviews product platform, mechanical compatibility, biometric functions, firmware scope, finish, packaging, compliance evidence and quality control before sampling and commercial release."],
    requirements: [["Target segment", "Define residential, hospitality, project or retail use, target market and expected annual volume."], ["Door compatibility", "Provide door material, thickness, handing, mortise, backset and installation constraints."], ["Credential mix", "Choose fingerprint, face, palm vein, PIN, card, app and key backup for the actual users."], ["Brand package", "Confirm logo placement, colours, manuals, cartons, labels and market-facing language."], ["Compliance and privacy", "Identify radio, electrical, battery, biometric-data and market approval requirements."], ["Quality and service", "Agree samples, validation, inspection, spare parts, warranty boundary and technical support."],
    ],
    process: [["01", "Submit the market brief, door specification, functions, branding and volume forecast."], ["02", "Select the base platform and confirm engineering, compliance and commercial scope."], ["03", "Validate samples for fit, credentials, user flow, finish, packaging and reliability."], ["04", "Release production with inspection criteria, spare-parts plan and support documents."]],
    faq: [["What can be customised in an OEM smart lock?", "Depending on the platform, options may include logo, colour, access methods, mortise preparation, packaging, manuals and selected software settings."], ["Can WONLY match a smart lock to an existing door range?", "Yes. Door thickness, preparation, mortise, handing, wiring and installation details must be reviewed before selection."], ["What information is needed to start?", "Share the target country, application, door specification, required functions, branding, forecast volume and desired launch date."]],
    related: [["Smart Lock Range", "/products/smart-locks"], ["S80 Smart Lock", "/products/smart-locks/s80"], ["OEM / ODM Partnership", "/partnership"]],
    evidence: [["Door-fit validation", "Confirm thickness, handing, mortise, backset, spindle, wiring and mounting before cosmetic customisation."], ["Credential testing", "Validate biometric recognition, PIN, card, app and mechanical backup across intended users and conditions."], ["Private-label release pack", "Approve logo, finish, manuals, labels, cartons, serialisation and market language on physical samples."], ["Production quality plan", "Define reliability tests, incoming inspection, final functional checks, sampling level and traceability before launch."]],
    ctaSubject: "Smart lock OEM and ODM feasibility review",
  },
  "acoustic-stc-entrance-doors": {
    path: "/solutions/acoustic-stc-entrance-doors",
    title: "Acoustic & STC-Rated Entrance Doors for Projects | WONLY",
    description: "Specify acoustic entrance doors for apartments, hotels and premium projects with STC targets, seals, thresholds, hardware and installation coordinated by WONLY.",
    eyebrow: "Acoustic Door Systems",
    h1: "Acoustic and STC-Rated Entrance Doors",
    lead: "Coordinate the complete opening around a measurable sound-control target instead of treating the door leaf as an isolated acoustic product.",
    image: "/images/door/gallery/g3-detail.jpg",
    audience: "For consultants, developers, hotel teams, contractors and door distributors",
    overviewTitle: "Acoustic Performance Belongs to the Complete Opening",
    overview: ["STC or Rw performance depends on the tested door, frame, perimeter seals, threshold, glazing, hardware preparation and installation. A high-rated leaf cannot compensate for uncontrolled gaps or an incompatible frame.", "WONLY helps project teams define the target, review the evidence boundary and coordinate security, fire, access-control and acoustic requirements before drawings and samples are approved."],
    requirements: [["Target rating", "State the required STC, Rw or project-specific criterion and the test method used by the consultant."], ["Opening construction", "Confirm wall type, frame profile, clearances, threshold and interfaces that affect leakage."], ["Seal system", "Coordinate perimeter seals, drop seals, meeting stiles and floor conditions for the tested configuration."], ["Hardware preparation", "Review viewers, locks, closers, access control and cable routes because every penetration can affect performance."], ["Conflicting requirements", "Resolve fire, egress, accessibility and security requirements without invalidating the acoustic assembly."], ["Site acceptance", "Define installation tolerances, inspection steps and any field test or commissioning requirement."]],
    process: [["01", "Issue the acoustic target, wall build-up, opening schedule, hardware and other performance requirements."], ["02", "Select a documented assembly and identify differences between the tested specimen and proposed opening."], ["03", "Approve drawings, seal details, samples and installation interfaces before production."], ["04", "Inspect delivery and installation, record gaps and complete the agreed site acceptance checks."]],
    faq: [["Is STC the same as Rw?", "No. They are different rating systems and should not be treated as numerically interchangeable without an acoustic consultant's review."], ["Can a smart lock be used on an acoustic entrance door?", "Yes when its preparation, cable route and hardware remain compatible with the documented assembly and seal strategy."], ["Does the laboratory rating guarantee site performance?", "No. Field performance also depends on wall interfaces, installation quality, gaps, seals and adjacent construction."]],
    related: [["STC 35 vs 40 vs 45", "/insights/stc-35-vs-40-vs-45-door-ratings"], ["Soundproof Security Doors", "/insights/soundproof-security-doors-stc-ratings"], ["Hotel Door Solutions", "/solutions/hotel-security-doors"]],
    evidence: [["Test configuration matrix", "Compare the report specimen, size, frame, seals, threshold, hardware and opening direction with the proposed doorset."], ["Seal-detail drawings", "Show continuous sealing at head, jambs, sill and meeting stiles, including hardware interruptions."], ["Installation checklist", "Record anchors, clearances, compression and automatic drop-seal contact before handover."], ["Field verification plan", "Agree visual inspection, gap measurements and any acoustic field testing before procurement release."]],
    ctaSubject: "Acoustic and STC entrance door specification review",
  },
  "coastal-corrosion-resistant-security-doors": {
    path: "/solutions/coastal-corrosion-resistant-security-doors",
    title: "Coastal Corrosion-Resistant Security Doors | WONLY",
    description: "Specify corrosion-resistant security doors for coastal villas and projects with material, finish, hardware, salt-exposure and maintenance requirements reviewed by WONLY.",
    eyebrow: "Coastal Project Doors",
    h1: "Coastal and Corrosion-Resistant Security Doors",
    lead: "Select the complete doorset for salt, humidity, UV and cleaning exposure—not only a decorative finish described as weather resistant.",
    image: "/images/door/door-banner7-1920x1000.jpg",
    audience: "For coastal developers, villa projects, architects, contractors and distributors",
    overviewTitle: "Durability Starts With the Exposure Category",
    overview: ["Distance from the sea alone does not define corrosion risk. Direct spray, prevailing wind, sheltered wet zones, humidity, UV, cleaning chemicals and maintenance frequency all influence the required material and finish system.", "WONLY supports review of the leaf, frame, fasteners, hinges, locks, decorative surfaces, drainage and packaging so the visible door and concealed components follow one durability strategy."],
    requirements: [["Exposure statement", "Document distance from shore, direct salt spray, prevailing weather, canopy protection, humidity and cleaning regime."], ["Base materials", "Select compatible leaf, frame, reinforcement and fastener materials; avoid galvanic combinations without isolation."], ["Finish system", "Define preparation, coating layers, colour, edge protection and repair procedure for the actual environment."], ["Hardware durability", "Coordinate hinges, lock body, cylinder, handle, fixings and electronic components for moisture and salt exposure."], ["Drainage and detailing", "Avoid water traps, protect cut edges and provide drainage or ventilation where the design requires it."], ["Maintenance plan", "Specify cleaning, inspection, lubrication and touch-up intervals as part of handover."]],
    process: [["01", "Submit the location, exposure, opening schedule, design references, security target and smart-lock needs."], ["02", "Review materials, finish system, hardware compatibility, samples and available durability evidence."], ["03", "Approve a reference specification with edge, fastener, drainage and maintenance details."], ["04", "Inspect finish and packaging, then deliver cleaning, touch-up and maintenance guidance."]],
    faq: [["Is aluminium automatically suitable for every coastal project?", "No. Alloy, surface preparation, coating, hardware compatibility and maintenance must match the actual exposure."], ["Can coastal doors include smart locks?", "Yes, but electronic modules, cable entries, seals, mechanical components and backup access require coordinated moisture protection."], ["What evidence should buyers request?", "Request material declarations, finish specifications, applicable salt-spray or corrosion evidence, approved samples and a maintenance method for the selected configuration."]],
    related: [["Cast Aluminium Security Doors", "/products/security-doors/cast-aluminium"], ["Coastal Climate Guide", "/insights/cast-aluminium-doors-coastal-climates"], ["Security Door Manufacturer", "/security-door-manufacturer"]],
    evidence: [["Exposure-to-material matrix", "Link each exterior and concealed component to the stated environmental condition."], ["Finish sample and process", "Approve colour and texture together with preparation, coating build and edge treatment."], ["Hardware compatibility record", "Check dissimilar metals, fasteners, hinges, lock components and electronic penetrations."], ["Maintenance handover", "Provide cleaning frequency, approved products, inspection points and repair instructions."]],
    ctaSubject: "Coastal corrosion-resistant security door review",
  },
  "commercial-steel-security-doors": {
    path: "/solutions/commercial-steel-security-doors",
    title: "Commercial Steel Security Doors for Projects | WONLY",
    description: "Specify commercial steel security doors for offices, hotels, apartments and public buildings with coordinated ratings, hardware, access control and project delivery.",
    eyebrow: "Commercial Door Systems",
    h1: "Commercial Steel Security Doors for Building Projects",
    lead: "Turn the building risk strategy into coordinated steel doorsets, hardware, access control, fire and egress requirements for every opening.",
    image: "/images/door/gallery/g4-factory.jpg",
    imageCaption: "WONLY security doors on the production line",
    audience: "For developers, architects, contractors, consultants, distributors and facility teams",
    overviewTitle: "Specify the Opening, Not a Generic Steel Door",
    overview: ["Commercial entrances, service routes, plant rooms, offices and secure back-of-house openings face different traffic, attack, fire and egress conditions. One generic door construction cannot answer every location.", "WONLY helps project teams coordinate the steel leaf and frame, security performance, hardware, fire or smoke duties, access control, finish, installation and handover around an opening-by-opening schedule."],
    requirements: [["Opening schedule", "Identify every opening, room relationship, finished size, handing, wall construction and exposure."], ["Security performance", "Define the threat, delay objective, locking points and evidence required for each risk zone."], ["Fire and egress", "Record rating, smoke control, swing, closer, latch, exit hardware and authority requirements separately."], ["Hardware and access", "Coordinate hinges, locks, closers, panic devices, readers, contacts, wiring and failure behaviour."], ["Traffic and environment", "Match cycle duty, impact exposure, corrosion protection and finish to operation and maintenance."], ["Installation and handover", "Define anchors, tolerances, perimeter interfaces, inspection records, labels, spares and maintenance files."]],
    process: [["01", "Issue the door schedule, risk zones, performance criteria, hardware set and access-control matrix."], ["02", "Review the complete doorset, evidence boundary, drawings, samples and interface responsibilities."], ["03", "Approve a reference opening, finish, hardware operation, inspection plan and change-control process."], ["04", "Release production by batch, inspect installation and deliver the coordinated handover record."]],
    faq: [["Are commercial steel security doors automatically fire-rated?", "No. Forced-entry, fire, smoke and egress are separate requirements. Where several apply, evidence must cover the proposed complete assembly."], ["Can access control and panic hardware be combined?", "Often yes, but the operating logic, free egress, fire-alarm response, power-loss state and approved hardware configuration must be coordinated."], ["What should be included in a commercial door RFQ?", "Provide the opening schedule, wall types, ratings, hardware sets, access-control matrix, finishes, quantities, delivery batches, destination and required documentation."]],
    related: [["Security Door Manufacturer", "/security-door-manufacturer"], ["Fire-Rated Security Doors", "/products/security-doors/fire-rated"], ["Engineering Doors", "/products/engineering-doors"]],
    evidence: [["Opening-by-opening compliance matrix", "Map security, fire, smoke, egress, accessibility and acoustic duties to each door mark."], ["Configuration-specific evidence", "Match the leaf, frame, anchors, hardware, glazing, size and wall interface to applicable reports."], ["Hardware and controls matrix", "Document normal use, fire alarm, power loss, network failure, override and emergency-release behaviour."], ["Inspection and handover pack", "Retain approved drawings, samples, production checks, installation records, labels, manuals and maintenance intervals."]],
    ctaSubject: "Commercial steel security door schedule review",
  },
  "cast-aluminium-security-doors": {
    path: "/products/security-doors/cast-aluminium",
    title: "Cast Aluminium Security Door Manufacturer & OEM | WONLY",
    description: "Source cast aluminium security doors for villas and premium projects with custom sizes, finishes, lock options and OEM engineering support from WONLY.",
    eyebrow: "Product Sourcing",
    h1: "Cast Aluminium Security Doors for Premium Projects",
    lead: "A project-ready sourcing page for distributors, villa developers and door brands comparing structure, finishes, smart-lock integration and custom production.",
    image: "/images/door-k300pro.png",
    imageCaption: "WONLY K300 Pro cast aluminium entrance door",
    imageFit: "contain",
    audience: "For distributors, villa developers, architects and OEM door brands",
    overviewTitle: "Specify the Complete Doorset, Not Only the Surface",
    overview: [
      "Cast aluminium is selected for deep decorative relief, corrosion resistance and a premium entrance appearance. Security performance, however, depends on the complete doorset: leaf structure, frame, hinges, locking system, installation and the tested configuration.",
      "WONLY supports specification review before quotation so buyers can align opening size, climate, security target, fire requirement, finish, smart-lock function and packaging with the intended market.",
    ],
    requirements: [
      ["Structure and opening", "Confirm clear opening, wall condition, handing, frame depth, threshold and single- or double-leaf format."],
      ["Finish and climate", "Select colour, texture and protective finish according to UV, humidity, salt exposure and cleaning conditions."],
      ["Lock integration", "Define mechanical, fingerprint, face-recognition or connected-lock requirements together with emergency access."],
      ["Compliance evidence", "Request documents for the exact doorset and configuration; decorative similarity does not establish tested performance."],
      ["Project consistency", "Approve drawings, colour samples and a reference unit before bulk production, then retain batch inspection records."],
      ["Export delivery", "Confirm packaging, loading plan, installation responsibility, spare parts and after-sales documentation before shipment."],
    ],
    process: [
      ["01", "Send opening schedule, quantity, destination market, performance target and preferred design."],
      ["02", "Review drawings, lock compatibility, finish samples, test scope and commercial configuration."],
      ["03", "Approve a reference specification or sample before production and batch inspection."],
      ["04", "Prepare export packaging, technical files, installation guidance and shipment documents."],
    ],
    faq: [
      ["Can cast aluminium security doors be customised?", "Yes. Size, leaf format, decorative panel, colour, handle and lock can be reviewed against engineering and production limits."],
      ["Are they suitable for coastal projects?", "They can be specified for coastal use, but alloy, hardware and finish must be selected for salt exposure and supported by relevant evidence."],
      ["Can a smart lock be integrated?", "Yes. Lock selection should be confirmed early because cut-outs, wiring, power backup and emergency access affect the door structure."],
    ],
    related: [["Security Door Series", "/products/security-doors"], ["Villa Security Doors", "/solutions/villa-security-doors"], ["Cast Aluminium vs Steel", "/insights/cast-aluminium-vs-steel-security-doors"]],
  },
  "fire-rated-security-doors": {
    path: "/products/security-doors/fire-rated",
    title: "Fire-Rated Security Door Manufacturer for Projects | WONLY",
    description: "Specify fire-rated security doors for residential and commercial projects with documentation review, hardware coordination and bulk delivery support from WONLY.",
    eyebrow: "Project Doors",
    h1: "Fire-Rated Security Doors for Project Specifications",
    lead: "Coordinate fire resistance, forced-entry protection, hardware and installation as one documented doorset for residential, hospitality and commercial projects.",
    image: "/images/factory door.png",
    audience: "For consultants, contractors, developers and door distributors",
    overviewTitle: "Fire Rating Belongs to the Tested Assembly",
    overview: [
      "A fire-rated security door combines requirements that are often reviewed separately. The leaf, frame, seals, hinges, lock, closer, glazing and installation method must match the documented assembly.",
      "Buyers should start with the applicable code and opening schedule, then verify the test standard, duration, direction, size range and permitted hardware before approving a commercial offer.",
    ],
    requirements: [
      ["Applicable standard", "State the jurisdiction, building type and required fire-test standard rather than requesting a generic fire certificate."],
      ["Rated duration", "Confirm whether the project requires 60, 90 or 120 minutes and whether integrity, insulation or smoke control applies."],
      ["Security performance", "Define anti-burglary construction and locking needs without changing the tested fire-door configuration."],
      ["Hardware schedule", "Coordinate hinges, closer, panic hardware, access control, seals and lock functions before final approval."],
      ["Installation boundary", "Confirm wall type, anchors, gaps, fire stopping and the party responsible for installation and inspection."],
      ["Submittal package", "Request drawings, applicable reports, datasheets, labels, installation instructions and maintenance requirements."],
    ],
    process: [["01", "Submit the door schedule, fire requirement, opening sizes, hardware and destination code."], ["02", "Map each opening to an applicable tested configuration and identify deviations."], ["03", "Approve shop drawings, hardware matrix, finish and documentation before manufacturing."], ["04", "Inspect labels and configuration, then hand over installation and maintenance files."]],
    faq: [["Is every security door automatically fire-rated?", "No. Fire resistance requires separate evidence for the complete doorset and intended configuration."], ["Can access control be added?", "Often yes, but the selected hardware and preparation must remain within the approved assembly or be reviewed by the responsible authority."], ["What should be included in an RFQ?", "Include standard, duration, quantity, sizes, wall type, handing, hardware, finish, access-control needs and delivery location."]],
    related: [["Engineering Doors", "/products/engineering-doors"], ["60 vs 90 vs 120 Minutes", "/insights/60-90-120-minute-fire-doors"], ["Fire Door Certifications", "/insights/fire-door-certifications-en-1634-ul-10c"]],
  },
  "hotel-security-doors": {
    path: "/solutions/hotel-security-doors",
    title: "Hotel Security Doors & Smart Locks for Projects | WONLY",
    description: "Plan hotel guest-room and back-of-house doors with security, fire, acoustic, access-control and finish requirements coordinated by WONLY.",
    eyebrow: "Hospitality Solution",
    h1: "Hotel Security Doors and Smart Entry Solutions",
    lead: "Coordinate guest-room experience, life safety, access management, acoustic privacy and durable finishes across hotel door packages.",
    image: "/images/proj-cairo-hotel.webp",
    audience: "For hotel developers, operators, designers and contractors",
    overviewTitle: "Different Hotel Openings Need Different Door Packages",
    overview: ["Guest rooms, suites, service corridors, plant rooms and public areas have different risks. A useful hotel schedule separates each opening by fire, acoustic, security, access and design requirements.", "WONLY supports package review across security doors, wooden doors and smart locks so the visible finish, hardware preparation and operational requirements are coordinated before production."],
    requirements: [["Guest-room privacy", "Coordinate acoustic target, door seals, viewer, latch behaviour and corridor light control."], ["Fire and egress", "Map rated openings, self-closing requirements and escape hardware to the applicable hotel code."], ["Access management", "Define card, mobile, biometric or staff access together with audit, power and emergency procedures."], ["Design consistency", "Approve room-type samples, veneer or colour references, hardware and signage locations."], ["Operational durability", "Specify cycle expectations, replaceable wear parts, cleaning resistance and maintenance access."], ["Phased delivery", "Align room batches, floor sequence, packaging labels and site storage with the installation programme."]],
    process: [["01", "Classify openings by room type, fire rating, acoustic target, access and finish."], ["02", "Coordinate the door, frame, lock and hardware matrix with operator and consultant teams."], ["03", "Approve a mock-up room or reference opening before bulk release."], ["04", "Deliver by floor or zone with labels, schedules, spare parts and handover files."]],
    faq: [["Can guest-room doors include smart locks?", "Yes. Confirm the lock platform, credential type, power strategy, emergency access and integration responsibility before door preparation."], ["How are acoustic requirements handled?", "Set a project target and coordinate leaf construction, perimeter seals, threshold and site installation; one component alone does not determine performance."], ["Can finishes match the interior design package?", "Custom colour and surface options can be reviewed using approved physical samples and mock-ups."]],
    related: [["Wooden Door Range", "/products/wooden-doors"], ["Smart Lock Range", "/products/smart-locks"], ["Hotel Door Buying Guide", "/insights/security-doors-for-hotels"]],
  },
  "villa-security-doors": {
    path: "/solutions/villa-security-doors",
    title: "Custom Villa Security Doors & Smart Entry | WONLY",
    description: "Design custom villa security doors with cast-aluminium finishes, smart locks, large openings and climate-specific options through WONLY project support.",
    eyebrow: "Residential Solution",
    h1: "Custom Security Doors for Villas and Premium Homes",
    lead: "Bring architecture, high-security construction and smart entry together for oversized, double-leaf and statement villa entrances.",
    image: "/images/gs-saudi-villa.jpg",
    imageCaption: "Jizan Industrial City Villas, Saudi Arabia",
    imageFit: "contain",
    audience: "For villa developers, architects, distributors and private projects",
    overviewTitle: "Start With the Opening, Climate and Entry Experience",
    overview: ["Villa entrance doors are often oversized and highly customised. Weight, hinge system, frame anchoring, weather exposure, threshold and smart-lock preparation must be resolved before decorative details are frozen.", "A structured brief helps compare options without sacrificing installation practicality or emergency access. WONLY reviews drawings, desired appearance and functional requirements as one package."],
    requirements: [["Architectural opening", "Provide finished opening, wall build-up, floor level, canopy condition and desired single-, double- or pivot format."], ["Security concept", "Define locking points, cylinder protection, hinge-side protection and the intended forced-entry evidence."], ["Smart entry", "Choose face, fingerprint, palm-vein, PIN, app or mechanical backup based on users and service conditions."], ["Weather exposure", "Review direct rain, sun, dust, salt and temperature before selecting finish, seals and hardware."], ["Oversized engineering", "Large leaves require weight, hinge, closer, frame and transportation review rather than proportional enlargement."], ["Installation and service", "Agree lifting access, installers, commissioning, spare parts and local maintenance responsibility."]],
    process: [["01", "Share elevation, opening details, location, climate and preferred entrance experience."], ["02", "Develop the configuration, finish direction, lock plan and installation boundary."], ["03", "Approve drawings, material samples and—where appropriate—a reference unit."], ["04", "Inspect, protect and ship the doorset with installation and commissioning guidance."]],
    faq: [["Can WONLY make oversized villa doors?", "Oversized configurations can be reviewed, subject to structural, hardware, transport and installation limits."], ["Which smart-lock method is best for a villa?", "The choice depends on user flow, outdoor exposure, privacy expectations, connectivity and the required emergency backup."], ["Can the finish be matched to the facade?", "Custom colours and textures can be sampled, but final appearance should be approved on a physical reference under relevant lighting."]],
    related: [["Cast Aluminium Doors", "/products/security-doors/cast-aluminium"], ["X70 Security Door", "/products/security-doors/x70"], ["Villa Buying Guide", "/insights/security-doors-for-villas"]],
  },
  "saudi-arabia-security-doors": {
    path: "/global/saudi-arabia/security-doors",
    title: "Security Door Supplier for Saudi Arabia Projects | WONLY",
    description: "Source security doors, villa entrances and smart locks for Saudi Arabia with climate, documentation, customisation and project-delivery review from WONLY.",
    eyebrow: "Saudi Arabia Market",
    h1: "Security Doors and Smart Entry for Saudi Arabia",
    lead: "A sourcing route for Saudi distributors and projects requiring heat-aware finishes, villa-scale entrances, documentation review and coordinated export delivery.",
    image: "/images/gs-saudi-villa.jpg",
    audience: "For Saudi distributors, developers, contractors and design teams",
    overviewTitle: "Specify for the Project, Climate and Approval Route",
    overview: ["Saudi projects range from premium villas to hospitality and large residential packages. Direct sun, heat, dust, coastal exposure and large architectural openings influence the door finish, seals, hardware and smart-entry configuration.", "Compliance requirements vary by building and authority. Buyers should provide the project code, consultant schedule and approval expectations so evidence can be checked against the exact proposed doorset."],
    requirements: [["Project authority", "Identify city, building use, consultant and the approval route before selecting documentation."], ["Climate zone", "State whether the opening faces direct sun, dust, humidity or coastal salt exposure."], ["Arabic documentation", "Confirm whether schedules, labels, manuals or handover materials require Arabic alongside English."], ["Villa and project sizes", "Provide opening schedules early; large leaves and repeated apartment types require different engineering and logistics."], ["Smart-lock service", "Define credentials, connectivity, backup access and the party responsible for commissioning and support."], ["Import and delivery", "Agree Incoterm, port, packaging, batch plan, documents and site receiving constraints."]],
    process: [["01", "Share project location, opening schedule, quantity, target standard and required delivery date."], ["02", "Review climate exposure, door configuration, smart lock and documentation gaps."], ["03", "Approve commercial and technical submittals, samples and packaging labels."], ["04", "Manufacture and deliver in agreed batches with shipment and handover files."]],
    faq: [["Does one Saudi requirement apply to every project?", "No. Requirements depend on location, building use and the approving authority; the project team should identify the applicable route."], ["Are Arabic materials available?", "Arabic-facing labels or documents can be scoped during submittal review where required."], ["Can products be customised for villas?", "Yes. Opening size, decorative finish, lock function and weather exposure can be reviewed for villa entrance packages."]],
    related: [["Global Projects", "/projects"], ["Villa Security Doors", "/solutions/villa-security-doors"], ["Saudi Market Insight", "/insights/saudi-arabia-uae-security-door-market-2026"]],
  },
  "uae-security-doors": {
    path: "/global/uae/security-doors",
    title: "Security Door Supplier for UAE Projects & Villas | WONLY",
    description: "Source security doors, hotel door packages and smart locks for UAE projects with finish, fire, access-control and delivery coordination from WONLY.",
    eyebrow: "United Arab Emirates Market",
    h1: "Security Doors and Smart Locks for UAE Projects",
    lead: "Coordinate premium finishes, coastal exposure, fire-door documentation, smart access and phased delivery for UAE residential and hospitality projects.",
    image: "/images/whole-house/smart-entry.webp",
    imageCaption: "WONLY X70 product demonstration",
    audience: "For UAE developers, consultants, contractors and distributors",
    overviewTitle: "Match Each Opening to Its Design and Compliance Role",
    overview: ["UAE developments often combine premium villa entrances, apartment doors, hotel packages, service doors and connected access. Treating them as one generic door type creates approval and installation risk.", "WONLY supports opening-by-opening review across security doors, wooden doors and smart locks, with attention to coastal exposure, finish samples, fire documentation and phased project logistics."],
    requirements: [["Authority and consultant", "Record the emirate, building use, consultant specification and required technical submittal format."], ["Fire-door scope", "Separate rated and non-rated openings, then coordinate labels, hardware, seals and installation requirements."], ["Coastal exposure", "Identify salt, humidity and direct-sun conditions before approving finish and hardware materials."], ["Premium finish", "Use physical samples and mock-ups to coordinate colour, texture, handle and surrounding facade materials."], ["Access integration", "Clarify lock platform, credentials, power, network, emergency operation and system-integrator responsibility."], ["Phased logistics", "Package and label by tower, floor, room type or villa batch to reduce site handling errors."]],
    process: [["01", "Issue the door schedule, specifications, finish references, access requirements and programme."], ["02", "Return a compliance matrix identifying matched configurations, options and open items."], ["03", "Approve samples, mock-ups, drawings and documentation before production release."], ["04", "Deliver by project phase with traceable labels, spares and handover documentation."]],
    faq: [["Can one supplier cover doors and smart locks?", "WONLY can coordinate security-door, wooden-door and smart-lock scopes, subject to the project specification and integration boundary."], ["How should coastal exposure be specified?", "State distance from coast, direct exposure and cleaning regime, then request material and finish evidence for the selected configuration."], ["Can deliveries be split by tower or floor?", "Yes. Phased packaging and labelling can be planned when the release schedule and site receiving process are agreed early."]],
    related: [["Hotel Door Solution", "/solutions/hotel-security-doors"], ["Fire-Rated Security Doors", "/products/security-doors/fire-rated"], ["Middle East Market Insight", "/insights/middle-east-security-door-market-2026"]],
  },
};

export default function IntentLandingPage({ pageKey }: { pageKey: PageKey }) {
  const page = PAGES[pageKey];
  const buying = procurement[pageKey as keyof typeof procurement];
  const openQuote = useQuoteStore(s => s.openQuote);
  useEffect(() => {
    let fired = false;
    const markEngaged = (engagementType: "time" | "scroll") => {
      if (fired) return;
      fired = true;
      trackEvent("content_engaged", { content_group: "commercial_landing_page", content_id: page.path, engagement_type: engagementType });
      window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (available > 0 && window.scrollY / available >= 0.5) markEngaged("scroll");
    };
    const timer = window.setTimeout(() => markEngaged("time"), 20000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, [page.path]);
  const faqSchema = page.faq.map(([name, answer]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answer } }));
  useSeo({
    title: page.title,
    description: page.description,
    path: page.path,
    image: `${SITE_URL}${page.image}`,
    type: page.path.startsWith("/products/") ? "product" : "website",
    localized: false,
    jsonLd: [
      { "@context": "https://schema.org", "@type": "WebPage", name: page.h1, description: page.description, url: `${SITE_URL}${page.path}/`, inLanguage: "en" },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqSchema },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.path.startsWith("/global/") ? "Global Markets" : page.path.startsWith("/solutions/") ? "Solutions" : "Products", item: `${SITE_URL}${page.path.startsWith("/global/") ? "/global-strategy/" : page.path.startsWith("/solutions/") ? "/projects/" : "/products/security-doors/"}` },
        { "@type": "ListItem", position: 3, name: page.h1, item: `${SITE_URL}${page.path}/` },
      ] },
    ],
  });

  return <div style={{ background: "#fff", color: DARK }}>
    <SiteHeader />
    <section className={`relative min-h-[72vh] overflow-hidden bg-[#0d0d0d] ${page.imageCaption ? "grid items-center md:grid-cols-2" : "flex items-end"}`}>
      {!page.imageCaption && <>
        <img src={page.image} alt={page.h1} className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/25" />
      </>}
      <div className="relative z-10 px-[7vw] pt-36 pb-20 max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-1 text-xs text-white/65"><Link to="/">Home</Link><ChevronRight size={13}/><span>{page.eyebrow}</span></nav>
        <div className={eyebrow} style={{ color: "#d8c8a7" }}>{page.eyebrow}</div>
        <h1 className="mt-4 max-w-4xl text-[38px] md:text-[64px] font-light leading-[1.05] text-white">{page.h1}</h1>
        <p className="mt-6 max-w-3xl text-[16px] md:text-[18px] leading-relaxed text-white/80">{page.lead}</p>
        <div className="mt-7 text-sm font-medium" style={{ color: "#d8c8a7" }}>{page.audience}</div>
        {buying && <div className="mt-8 flex flex-wrap gap-4"><a href="#product-selection" className="rounded-full border border-white/50 px-6 py-3 text-white">Explore product options</a><button onClick={() => openQuote({ subject: buying.label })} className="rounded-full bg-[#BFA06A] px-6 py-3 text-[#221F20]">Discuss specifications & quote</button></div>}
      </div>
      {page.imageCaption && (
        <figure className="relative bg-[#221f20]">
          <img src={page.image} alt={page.imageCaption} fetchPriority="high" className={page.imageFit === "contain" ? "block h-auto max-h-[520px] w-full object-contain p-6" : "block h-auto w-full"} />
          <figcaption className="px-5 py-3 text-sm text-white/80">{page.imageCaption}</figcaption>
        </figure>
      )}
    </section>

    {buying && <section id="product-selection" className="scroll-mt-24 px-[7vw] py-14 bg-[#F5F1EA]"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-light">Choose a starting point</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{buying.products.map(([label, href]) => <Link key={href} to={href} className="rounded-xl border border-[#ded6c8] bg-white p-6 hover:border-[#BFA06A]">{label} →</Link>)}</div><div className="mt-9 grid gap-8 md:grid-cols-2"><div><h3 className="font-semibold">What to share</h3><p className="mt-3">{buying.inputs}</p></div><div><h3 className="font-semibold">What we will review</h3><p className="mt-3">{buying.next}</p></div></div><p className="mt-6 text-sm">Certification and performance must be verified for the selected model and complete configuration, not assumed for the entire range.</p></div></section>}
    <section className="px-[7vw] py-20 md:py-28"><div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr]">
      <Reveal><div className={eyebrow} style={{ color: GOLD_DEEP }}>Buyer Brief</div><h2 className={h2cls + " mt-4"}>{page.overviewTitle}</h2></Reveal>
      <div>{page.overview.map((text) => <p key={text} className="mb-5 text-[16px] leading-[1.8]" style={{ color: MUTED }}>{text}</p>)}</div>
    </div></section>

    <section className="px-[7vw] py-20 md:py-28" style={{ background: CHAMP_BG }}><div className="mx-auto max-w-6xl">
      <div className={eyebrow} style={{ color: GOLD_DEEP }}>Specification Checklist</div><h2 className={h2cls + " mt-4 max-w-3xl"}>What Buyers Should Define Before Quotation</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{page.requirements.map(([title, text], index) => <Reveal key={title} delay={(index % 3) * 60}><div className="h-full rounded-2xl border border-[#ded6c8] bg-white p-6"><div className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: `${GOLD}22` }}><Check size={15} style={{ color: GOLD }}/></span><h3 className="font-semibold">{title}</h3></div><p className="mt-4 text-sm leading-relaxed" style={{ color: MUTED }}>{text}</p></div></Reveal>)}</div>
    </div></section>

    <section className="px-[7vw] py-20 md:py-28"><div className="mx-auto max-w-6xl"><div className={eyebrow} style={{ color: GOLD_DEEP }}>Project Workflow</div><h2 className={h2cls + " mt-4"}>From Requirement to Delivery</h2><div className="mt-12 grid gap-6 md:grid-cols-4">{page.process.map(([step, text]) => <div key={step} className="border-t-2 pt-5" style={{ borderColor: GOLD }}><div className="text-2xl font-light" style={{ color: GOLD_DEEP }}>{step}</div><p className="mt-3 text-sm leading-relaxed" style={{ color: MUTED }}>{text}</p></div>)}</div></div></section>

    {page.evidence && <section className="px-[7vw] py-20 md:py-28" style={{ background: DARK }}><div className="mx-auto max-w-6xl"><div className={eyebrow} style={{ color: CHAMP }}>Evidence Before Award</div><h2 className={h2cls + " mt-4 max-w-3xl text-white"}>What a Project Buyer Should Verify</h2><div className="mt-12 grid gap-5 md:grid-cols-2">{page.evidence.map(([title, text], index) => <Reveal key={title} delay={(index % 2) * 60}><div className="h-full rounded-2xl border border-white/15 bg-white/[0.04] p-6"><h3 className="text-lg font-medium text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed text-white/65">{text}</p></div></Reveal>)}</div></div></section>}

    <section className="px-[7vw] py-20 md:py-28" style={{ background: CHAMP_BG }}><div className="mx-auto max-w-4xl"><div className={eyebrow} style={{ color: GOLD_DEEP }}>FAQ</div><h2 className={h2cls + " mt-4"}>Procurement Questions</h2><div className="mt-10 divide-y divide-[#ded6c8]">{page.faq.map(([question, answer]) => <div key={question} className="py-6"><h3 className="text-lg font-semibold">{question}</h3><p className="mt-3 leading-relaxed" style={{ color: MUTED }}>{answer}</p></div>)}</div></div></section>

    <section className="px-[7vw] py-16"><div className="mx-auto max-w-6xl"><h2 className="text-sm font-semibold uppercase tracking-[0.15em]" style={{ color: GOLD_DEEP }}>Related Products & Guides</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{page.related.map(([label, path]) => <Link key={path} to={path} className="group flex items-center justify-between rounded-xl border border-[#ded6c8] p-5 font-medium hover:bg-[#f8f5ee]">{label}<ArrowRight size={17} className="transition-transform group-hover:translate-x-1"/></Link>)}</div></div></section>
    <CtaBand title="Discuss Your Door or Smart-Entry Requirement" sub="Send the market, project type, quantity, opening schedule and target delivery date. Our team will identify the next technical inputs." subject={page.ctaSubject || page.h1} />
    <SiteFooter />
  </div>;
}
