import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  CircleAlert,
  Download,
  Droplets,
  Factory,
  Gauge,
  HeartPulse,
  Landmark,
  Layers3,
  Mail,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Utensils,
  Waves,
  Wind,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import Header from "@/app/layouts/header";
import Footer from "@/app/layouts/footer";

import styles from "../ultrafiltration-system/ultrafiltration-system.module.css";
import local from "../cation-bed/cation-bed.module.css";
import degasser from "./degasser-tower.module.css";

type TableRow = readonly string[];

const technicalRows: TableRow[] = [
  ["AQU-DG-0.1", "100", "FRP", "200", "1,500", "1,200", "PP Pall Ring", "10 @ 10", "15"],
  ["AQU-DG-0.25", "250", "FRP", "300", "2,000", "1,500", "PP Pall Ring", "20 @ 150", "20"],
  ["AQU-DG-0.5", "500", "FRP", "400", "2,500", "2,000", "PP Structured", "40 @ 150", "25"],
  ["AQU-DG-1.0", "1,000", "FRP / MSEP", "500", "3,000", "2,400", "PP Structured", "70 @ 150", "32"],
  ["AQU-DG-2.0", "2,000", "MSEP / MSRL", "700", "4,000", "3,000", "PP Structured", "120 @ 200", "40"],
  ["AQU-DG-3.0", "3,000", "MSEP / MSRL", "800", "4,500", "3,500", "PP Structured", "180 @ 200", "50"],
  ["AQU-DG-5.0", "5,000", "MSEP / MSRL", "1,000", "5,500", "4,500", "PP Structured", "300 @ 250", "65"],
  ["AQU-DG-7.5", "7,500", "MSEP / MSRL", "1,200", "6,500", "5,000", "PP Structured", "450 @ 250", "80"],
  ["AQU-DG-10", "10,000", "MSEP / MSRL", "1,400", "7,500", "6,000", "PP Structured", "600 @ 300", "100"],
];

const qualityRows: TableRow[] = [
  ["pH", "—", "5.5–6.5", "6.8–7.5"],
  ["Total hardness (as CaCO₃)", "mg/L", "50–500", "50–500 (same)"],
  ["Calcium hardness (as CaCO₃)", "mg/L", "20–300", "20–300 (same)"],
  ["Dissolved CO₂", "mg/L", "20–100", "< 1–5"],
  ["Alkalinity (as CaCO₃)", "mg/L", "10–50", "10–50 (same)"],
  ["TDS", "mg/L", "100–2,000", "100–2,000 (same)"],
  ["Temperature", "°C", "15–40", "15–40"],
];

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Wind, title: "Efficient CO₂ removal", text: "The brochure cites up to 90–99% removal. This is a qualification target for review, not a guarantee; actual performance depends on the water and gas-side design." },
  { icon: Layers3, title: "FRP, MSEP and MSRL", text: "Vessel construction options are shown across the 100–10,000 LPH brochure range." },
  { icon: SlidersHorizontal, title: "PP packing options", text: "PP pall ring and structured packing are listed; the final packing selection depends on the approved duty and conditions." },
  { icon: Gauge, title: "Low pressure drop", text: "Listed as a brochure feature. Actual pressure drop and energy demand depend on tower geometry, packing, water flow and air flow." },
  { icon: Building2, title: "Compact footprint", text: "Packed-tower construction can support a compact treatment package when the final layout is engineered for the site." },
  { icon: Factory, title: "Industrial and boiler duties", text: "Applications include industrial water, boiler feed, RO and DM plants as one stage in a larger treatment train." },
  { icon: Settings2, title: "Automatic or manual", text: "Control and valve arrangements can be selected around the approved operating and maintenance approach." },
  { icon: Wrench, title: "Easy installation and maintenance", text: "The brochure describes a simple, low-maintenance arrangement; follow the approved manual for actual service requirements." },
  { icon: ShieldCheck, title: "Custom engineering", text: "Tower size, vessel material, packing and air-side arrangement should be selected from feed analysis and the required outlet target." },
];

const applications: { icon: LucideIcon; title: string; note: string }[] = [
  { icon: Gauge, title: "Boiler Feed Water", note: "A degasser can be one stage before the approved boiler-water train." },
  { icon: Waves, title: "RO / DM Plant", note: "Use depends on feed CO₂, downstream membranes or ion exchange and target quality." },
  { icon: Factory, title: "Power Plants", note: "Final process design depends on plant chemistry and operating conditions." },
  { icon: HeartPulse, title: "Pharmaceutical Industry", note: "Additional treatment and validation are application-specific." },
  { icon: Utensils, title: "Food & Beverage", note: "Suitable utility and process-water duties require review." },
  { icon: Building2, title: "Chemical Industry", note: "Materials, gas handling and corrosion compatibility require confirmation." },
  { icon: Waves, title: "Textile Industry", note: "Feed chemistry and the downstream water use determine the duty." },
  { icon: Landmark, title: "Steel & Metal Processing", note: "Degassing may support process-water chemistry control as part of a larger train." },
  { icon: Droplets, title: "Cooling Water Systems", note: "Corrosion-control benefit is qualified and must be verified for the system." },
];

const faqs = [
  ["What is a degasser tower?", "A degasser tower transfers dissolved carbon dioxide from water into a gas stream. Water is distributed over packing while air moves through the tower; the actual transfer depends on the approved design and operating conditions."],
  ["What does a degasser tower remove?", "This page focuses on dissolved CO₂ reduction. Do not infer removal of every dissolved gas, salts, hardness, TDS or complete demineralisation. The brochure also mentions other gases, but the exact gas duty must be confirmed for each project."],
  ["How does dissolved CO₂ affect water?", "Dissolved CO₂ can influence pH and downstream water chemistry. Lowering CO₂ may support corrosion-control objectives, but the result depends on the full water system and is not a universal guarantee."],
  ["What capacities are listed?", "The technical schedule lists 100 LPH to 10,000 LPH, with FRP, MSEP and MSRL vessel options across the stated model range."],
  ["Which vessel materials are available?", "The listed configurations are FRP, MSEP (mild steel with FRP or epoxy lining) and MSRL (mild steel rubber-lined). The final selection depends on feed chemistry, temperature, layout and duty."],
  ["What packing is used?", "The working transcription lists PP Pall Ring and PP Structured packing. Other options shown on this page are PP Raschig Ring and PVC / PP Honeycomb Packing; packing grade, dimensions and suitability must be confirmed against the approved design."],
  ["Does the tower reduce hardness or TDS?", "No removal is claimed here for hardness, calcium hardness, alkalinity or TDS. These are shown as representative same-value inlet/outlet parameters; degassing is primarily a gas-transfer step."],
  ["What air flow or blower size is required?", "The table preserves brochure notation such as 10 @ 10 and 600 @ 300. The meaning and units of the pressure/head notation, as well as blower selection, must be confirmed by AQUEN; no ratio or motor-power claim is made here."],
  ["Can a degasser guarantee pH or outlet CO₂?", "No. The displayed inlet and outlet values are indicative brochure values. Feed chemistry, temperature, packing, tower design and water and air flows determine the actual result."],
  ["Where is the degasser installed?", "It may be installed before downstream RO, DM or boiler-feed treatment when the approved process design identifies dissolved CO₂ as a relevant duty. It does not independently produce boiler-grade, pharmaceutical or demineralised water."],
  ["What information is needed for selection?", "Share flow in LPH, vessel preference, feed CO₂, pH, temperature, water analysis, existing RO or DM details, desired outlet CO₂ or pH and the site application."],
  ["How do I request a quotation?", "Use the enquiry form below or contact AQUEN with the required capacity, water analysis and application details. Final dimensions, packing, air-side equipment and performance must be confirmed in the approved proposal."],
] as const;

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <div className={styles.sectionHeading}><span>{eyebrow}</span><h2>{title}</h2>{children ? <p>{children}</p> : null}</div>;
}

function DataTable({ headers, rows, compact = false, label }: { headers: string[]; rows: TableRow[]; compact?: boolean; label: string }) {
  return <div className={`${styles.tableWrap} ${compact ? styles.compactTable : ""}`}><table aria-label={label}><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={`${row[0]}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

function ProcessDiagram() {
  return <div className={local.processBoard}>
    <div className={local.processPath} aria-label="Degasser tower process flow diagram">
      <div className={local.processNode}><span>01 · WATER</span><strong>Raw Water</strong><small>High dissolved CO₂</small></div>
      <div className={local.processArrow} aria-hidden="true"><ArrowRight size={22} /></div>
      <div className={local.processNode}><span>02 · FEED</span><strong>Feed Pump</strong><small>Distributes water to the tower</small></div>
      <div className={local.processArrow} aria-hidden="true"><ArrowRight size={22} /></div>
      <div className={`${local.processNode} ${local.processNodeActive}`}><span>03 · CONTACT</span><strong>Degasser Tower</strong><small>Packed with PP media</small></div>
      <div className={local.processArrow} aria-hidden="true"><ArrowRight size={22} /></div>
      <div className={local.processNode}><span>04 · WATER</span><strong>Treated Water</strong><small>Lower CO₂; to storage or further treatment</small></div>
      <div className={local.processArrow} aria-hidden="true"><ArrowRight size={22} /></div>
      <div className={local.processNode}><span>05 · GAS</span><strong>Air Vent</strong><small>CO₂-rich air leaves the tower</small></div>
    </div>
    <div className={degasser.flowLegend}><span><i />Water flow</span><span><i className={degasser.gas} />Gas / air leaving tower</span></div>
    <div className={local.processFoot}><span><b>Packed-tower contact</b> provides the water-to-air transfer surface.</span><span><b>Air flow and water flow</b> must be maintained within the approved design conditions.</span></div>
  </div>;
}

export default function DegasserTowerContent() {
  return <div className={styles.page}>
    <Header />
    <main>
      <section className={styles.hero}><div className={styles.heroGlow} aria-hidden="true" /><div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span>Solutions</span><ChevronRight size={14} aria-hidden="true" /><strong>Degasser Tower</strong></nav>
<div className={styles.heroGrid}><div className={styles.heroCopy}><span className={styles.eyebrow}>AQUEN SOLUTION SYSTEM · AIR STRIPPING</span><h1>Degasser <em>Tower</em></h1><h2>CO₂ Removal System</h2><p>Efficient Removal of Dissolved Carbon Dioxide (CO₂). AQUEN degasser towers transfer dissolved CO₂ from water into an air stream through packed-tower contact. The final result depends on feed chemistry, temperature, tower design, packing, water flow and air flow.</p><div className={styles.heroActions}><Link className={styles.primaryButton} href="#quote">Request a Quote <ArrowRight size={17} /></Link><Link className={styles.textButton} href="/contact">Contact Us <ArrowRight size={15} /></Link><a className={styles.downloadButton} href="/degasser-tower-brochure.pdf" download="Aquen-Degasser-Tower-Brochure.pdf" aria-label="Download the Aquen Degasser Tower brochure PDF">Download Brochure <Download size={16} /></a></div><div className={styles.heroMetrics}><div><strong>100–10,000 LPH</strong><span>brochure capacity range</span></div><div><strong>FRP / MSEP / MSRL</strong><span>vessel options</span></div><div><strong>PP packing</strong><span>contact media options</span></div></div><p className={styles.heroNote}>Design · Manufacturing · Supply · Installation · Commissioning · AMC · Final performance subject to approved engineering</p></div><div className={styles.heroVisual}><div className={styles.heroVisualFrame}><Image src="/degasser.png" alt="Degasser tower system reference photograph" fill priority sizes="(max-width: 850px) 100vw, 52vw" /></div><div className={styles.heroBadge}><BadgeCheck size={16} /><span>Degasser system reference</span></div><div className={styles.heroCaption}><span>Application</span><strong>CO₂ reduction</strong><span>Construction</span><strong>FRP / MSEP / MSRL</strong></div></div></div>
      </div></section>

      <section className={`${styles.section} ${styles.lightSection}`} id="visual-references"><div className={styles.container}><SectionHeading eyebrow="Degasser tower visuals" title="Degasser tower references">Reference visuals for the Degasser Tower, presented for project discussion and equipment confirmation.</SectionHeading><div className={styles.visualReferenceGrid}><figure className={styles.visualReferenceFigure}><Image src="/degasser-tower-project-references.png" alt="Degasser tower project and installation references" width={1071} height={712} /><figcaption><span>Project references</span><strong>Degasser tower installations</strong></figcaption></figure><figure className={styles.visualReferenceFigure}><Image src="/degasser-tower-brochure-reference.png" alt="Degasser tower brochure and technical reference" width={1063} height={712} /><figcaption><span>Brochure reference</span><strong>Degasser Tower system</strong></figcaption></figure></div></div></section>

      <section className={styles.section}><div className={styles.container}><SectionHeading eyebrow="01 · Degasser tower overview" title="Transfer dissolved CO₂ from water into a gas stream">A packed degasser tower brings water and air into contact. CO₂ moves from the liquid phase into the outgoing gas stream. Actual performance depends on feed chemistry, temperature, tower geometry, packing, air flow, water flow and site conditions.</SectionHeading><div className={local.modeGrid}><article className={local.modeCard}><div className={local.modeIcon}><Droplets size={21} /></div><span>WATER-SIDE DUTY</span><h3>Lower dissolved carbon dioxide</h3><p>The primary duty presented here is dissolved CO₂ reduction, which may improve pH conditions for a downstream process when the complete water train is designed for it.</p><strong>Typical target: lower dissolved CO₂</strong></article><article className={local.modeCard}><div className={local.modeIcon}><Wind size={21} /></div><span>GAS-SIDE TRANSFER</span><h3>Vent CO₂-rich air from the tower</h3><p>Air passes through the packed contact zone and leaves with transferred CO₂. Blower, vent and any exhaust-treatment requirements must be designed and confirmed for the site.</p><strong>Typical outcome: CO₂-rich air leaving the tower</strong></article></div><div className={styles.cautionNote}><CircleAlert size={19} /><div><strong>Scope of the treatment step</strong><span>A degasser does not by itself remove hardness, calcium, alkalinity, TDS, salts or every dissolved gas, and it does not independently produce fully demineralised or boiler-grade water.</span></div></div></div></section>

      <section className={`${styles.section} ${styles.lightSection}`} id="configurations"><div className={styles.container}><SectionHeading eyebrow="02 · Product configurations" title="Choose the vessel around the water duty">The brochure presents three degasser-tower configurations. Dimensions, pressure ratings, prices and certifications are not inferred here; the final selection requires water analysis and engineering confirmation.</SectionHeading><div className={local.productGrid}><article className={local.productCard}><div className={local.productBody}><span>01 · FRP DEGASSER TOWER</span><h3>Fibreglass Reinforced Plastic</h3><strong>100 LPH–5,000 LPH</strong><p>FRP vessel with PP internals and PP packing as listed in the brief.</p><small>Confirm vessel construction, packing and final duty against the approved design.</small></div></article><article className={local.productCard}><div className={local.productBody}><span>02 · MSEP DEGASSER TOWER</span><h3>Mild Steel with FRP / Epoxy Lining</h3><strong>1,000 LPH–10,000 LPH</strong><p>MSEP vessel construction shown in the available brochure reference.</p><small>Confirm lining system, air-side arrangement and operating limits.</small></div></article><article className={local.productCard}><div className={local.productBody}><span>03 · MSRL DEGASSER TOWER</span><h3>Mild Steel Rubber-Lined</h3><strong>500 LPH–10,000 LPH</strong><p>MSRL vessel construction as listed in the working brief.</p><small>No verified MSRL-specific product photograph was found in the current asset set.</small></div></article></div></div></section>

      <section className={`${styles.section} ${styles.darkSection}`} id="process-flow"><div className={styles.container}><SectionHeading eyebrow="03 · Process flow" title="Raw water → feed pump → packed tower → lower-CO₂ water">The diagram distinguishes the water path from the air / gas path. It does not add an unverified air-to-water ratio, blower power, exhaust-treatment step or pressure guarantee.</SectionHeading><ProcessDiagram /><p className={styles.darkNote}>Air venting, gas handling and any exhaust treatment must be defined by the approved site design and applicable requirements.</p></div></section>

      <section className={styles.section} id="why-choose"><div className={styles.container}><SectionHeading eyebrow="04 · Why choose a degasser tower" title="A focused CO₂-control step for a larger water train">The value of a degasser is tied to the chemistry and equipment downstream. The sequence below shows the intended reasoning without turning corrosion or pH improvement into a universal performance guarantee.</SectionHeading><div className={local.stepGrid}><article><span>01</span><Droplets size={20} /><h3>Water carries CO₂</h3><p>Dissolved carbon dioxide enters with the feed water and can influence pH and water chemistry.</p></article><article><span>02</span><Gauge size={20} /><h3>pH and chemistry are influenced</h3><p>The actual impact depends on feed composition, temperature and the rest of the treatment system.</p></article><article><span>03</span><Layers3 size={20} /><h3>Packed contact area</h3><p>PP packing supports water-to-air contact inside the tower and enables gas transfer.</p></article><article><span>04</span><Wind size={20} /><h3>CO₂ transfers to gas</h3><p>Air flow carries transferred CO₂ away from the liquid phase and out through the vent path.</p></article><article><span>05</span><ShieldCheck size={20} /><h3>Downstream protection may improve</h3><p>Lower CO₂ may support corrosion-control objectives downstream, subject to verification for the actual system.</p></article></div></div></section>

      <section className={`${styles.section} ${styles.lightSection}`} id="features"><div className={styles.container}><SectionHeading eyebrow="05 · Key features" title="Packed-tower design options for industrial water duties">The following features are based on the working brochure brief. Each is subject to packing selection, air-side design, feed chemistry, operating conditions and final engineering review.</SectionHeading><div className={styles.featureGrid}>{features.map(({ icon: Icon, title, text }) => <article className={styles.featureCard} key={title}><div className={styles.featureIcon}><Icon size={20} /></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className={styles.section} id="internal-packing"><div className={styles.container}><SectionHeading eyebrow="06 · Internal packing" title="INTERNAL PACKING OPTIONS">Packing selection affects contact area, hydraulics, pressure drop and transfer performance. The labels below follow the brief; grade, dimensions, material compatibility and suitability must be confirmed for the selected duty.</SectionHeading><div className={degasser.packingGrid}><article className={degasser.packingCard}><div className={degasser.packingBody}><span>01 · PP MEDIA</span><h3>PP Pall Ring</h3><p>Listed packing option for the smaller model entries in the technical schedule.</p><small>Exact packing image, grade and dimensions to confirm.</small></div></article><article className={degasser.packingCard}><div className={degasser.packingBody}><span>02 · PP MEDIA</span><h3>PP Structured Packing</h3><p>Listed packing option across the larger model entries in the technical schedule.</p><small>Exact packing image, grade and dimensions to confirm.</small></div></article><article className={degasser.packingCard}><div className={degasser.packingBody}><span>03 · PP MEDIA</span><h3>PP Raschig Ring</h3><p>Shown as an available option in the brief for engineering review.</p><small>Selection, size and suitability to confirm for the application.</small></div></article><article className={degasser.packingCard}><div className={degasser.packingBody}><span>04 · HIGH EFFICIENCY</span><h3>PVC / PP Honeycomb Packing</h3><p>High-efficiency option listed in the brief for suitability confirmation.</p><small>Exact material, geometry and performance data to confirm.</small></div></article></div></div></section>

      <section className={`${styles.section} ${styles.lightSection}`} id="technical-specifications"><div className={styles.container}><SectionHeading eyebrow="07 · Catalogue data" title="TECHNICAL SPECIFICATIONS & DIMENSIONS — DEGASSER TOWER (100 LPH TO 10,000 LPH)">The table preserves the working brochure transcription. Treat all dimensions, vessel types, packing assignments, connection sizes and blower notation as indicative until confirmed against the original high-resolution brochure or AQUEN data sheet.</SectionHeading><div className={styles.sourceBanner}><CircleAlert size={19} /><div><strong>Working transcription — engineering verification required</strong><span>Confirm the meaning and units of “@ m WC”, blower duty, tower and packing heights, vessel construction, packing type, connection sizes and any site-specific design conditions before issuing a quotation or guarantee.</span></div></div><DataTable label="Degasser tower technical specifications and dimensions" headers={["Model", "Flow rate (LPH)", "Vessel type", "Tower diameter (mm)", "Tower height (mm)", "Packing height (mm)", "Packing type", "Air blower (m³/hr @ m WC)", "Inlet / outlet size (NB)"]} rows={technicalRows} /><p className={styles.tableFootnote}>These values are displayed as a working transcription, not as a verified engineering data sheet, blower selection or performance guarantee.</p></div></section>

      <section className={styles.section} id="quality-data"><div className={styles.container}><SectionHeading eyebrow="08 · Water quality" title="TYPICAL INLET & OUTLET PARAMETERS">These values are preserved as indicative working values. A degasser is primarily a dissolved-gas transfer step; hardness, calcium hardness, alkalinity and TDS are not expected to be removed by air stripping. Confirm the interpretation of the “&lt; 1–5 mg/L” dissolved-CO₂ outlet range.</SectionHeading><DataTable label="Typical degasser tower inlet and outlet water quality parameters" headers={["Parameter", "Unit", "Typical inlet", "Typical outlet (after degasser)"]} rows={qualityRows} compact /><div className={styles.inlineWarning}><CircleAlert size={18} /><span>Do not claim guaranteed pH, CO₂, hardness or TDS results. The displayed same-value hardness, alkalinity and TDS rows are intended to make the treatment boundary clear, not to replace a site water analysis or test result.</span></div></div></section>

      <section className={`${styles.section} ${styles.lightSection}`} id="applications"><div className={styles.container}><SectionHeading eyebrow="09 · Applications & industries" title="Where a degasser tower may fit">A degasser tower is one stage in a larger treatment train. It does not independently produce boiler-grade water, pharmaceutical water or fully demineralised water.</SectionHeading><div className={local.applicationSection}><div className={local.applicationLead}><span className={styles.miniEyebrow}>Application map</span><h3>Match CO₂ control to the process</h3><p>Review the complete feed analysis, downstream equipment and required outlet quality before selecting a tower or claiming corrosion-control benefit.</p></div><div className={local.applicationGrid}>{applications.map(({ icon: Icon, title, note }) => <article className={local.applicationCard} key={title}><span className={local.applicationIcon} aria-hidden="true"><Icon size={17} /></span><strong>{title}</strong><small>{note}</small></article>)}</div></div></div></section>

      <section className={styles.section} id="ongoing-projects"><div className={styles.container}><SectionHeading eyebrow="10 · Project references" title="ONGOING SITE PROJECTS">The following captions follow the requested project list. The images are repository reference photographs; customer names, locations, dates and measured performance are not claimed here.</SectionHeading><div className={degasser.projectGrid}><article className={degasser.projectCard}><div className={degasser.projectVisual}><Image src="/degasser.png" alt="FRP degasser tower reference photograph" fill sizes="(max-width: 850px) 100vw, 33vw" /></div><div className={degasser.projectBody}><span>01 · PROJECT REFERENCE</span><h3>FRP Degasser Tower</h3><strong>500 LPH · Installation in Progress</strong><p>Project status caption to confirm with AQUEN before publication as a live project update.</p><small>Reference image; no customer, location or date stated.</small></div></article><article className={degasser.projectCard}><div className={degasser.projectVisual}><Image src="/degasser-tower-msep-5000-lph.png" alt="MSEP degasser tower reference photograph" fill sizes="(max-width: 850px) 100vw, 33vw" /></div><div className={degasser.projectBody}><span>02 · PROJECT REFERENCE</span><h3>MSEP Degasser Tower</h3><strong>2,000 LPH · Site Installation</strong><p>Project status caption to confirm with AQUEN before publication as a live project update.</p><small>Reference image; no customer, location or date stated.</small></div></article><article className={degasser.projectCard}><div className={degasser.projectVisual}><Image src="/installation-img3.png" alt="AQUEN site installation reference photograph" fill sizes="(max-width: 850px) 100vw, 33vw" /></div><div className={degasser.projectBody}><span>03 · PROJECT REFERENCE</span><h3>MSRL Degasser Tower</h3><strong>10,000 LPH · Ongoing Project</strong><p>Project status caption to confirm with AQUEN before publication as a live project update.</p><small>Reference image; no customer, location or date stated.</small></div></article></div></div></section>

      <section className={`${styles.section} ${styles.darkSection}`} id="operation"><div className={styles.container}><SectionHeading eyebrow="11 · Operation" title="Keep the water path, gas path and packing condition within design">The tower must be operated under the approved water and air flow conditions. Use AQUEN’s approved manual for the final equipment list, controls, inspection points, maintenance intervals and safe venting requirements.</SectionHeading><div className={local.operatingGrid}><div className={degasser.operatingFlow}><div><b>01</b><span><strong>Feed the tower:</strong> water is distributed through the packed contact zone.</span></div><div><b>02</b><span><strong>Contact the packing:</strong> water and air move through the tower with the approved flow arrangement.</span></div><div><b>03</b><span><strong>Transfer CO₂:</strong> dissolved CO₂ moves from the liquid into the outgoing air stream.</span></div><div><b>04</b><span><strong>Continue the train:</strong> treated water moves to storage or further treatment, while CO₂-rich air leaves through the vent path.</span></div></div><div className={local.operatingNote}><CircleAlert size={19} /><div><strong>Operating values require confirmation</strong><p>Do not infer blower power, pressure, air-to-water ratio, control logic, maintenance schedule or exhaust-treatment requirements from this page. Confirm feed chemistry, packing condition, water flow, air flow, venting and controls with the approved AQUEN manual.</p></div></div></div></div></section>

      <section className={styles.faqSection} id="faq"><div className={styles.container}><SectionHeading eyebrow="12 · Frequently asked questions" title="Degasser tower questions, answered clearly" /><div className={styles.faqList}>{faqs.map(([question, answer]) => <details className={styles.faqItem} key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section className={`${styles.section} ${local.quoteSection}`} id="quote"><div className={styles.container}><div className={local.quoteGrid}><div><span className={styles.eyebrow}>13 · Design, manufacturing, supply, installation, commissioning & AMC</span><h2>Let&apos;s select the right degasser-tower configuration.</h2><p>Share your required flow, vessel preference, feed-water analysis and downstream process. AQUEN can confirm the packing, tower dimensions, air-side arrangement and expected outlet target for review.</p><div className={styles.ctaChecklist}><span><Check size={16} />Required capacity in LPH</span><span><Check size={16} />FRP, MSEP or MSRL preference</span><span><Check size={16} />Feed CO₂, pH and temperature</span><span><Check size={16} />Existing RO / DM details and target outlet</span></div><div className={local.contactPanel}><span>Contact AQUEN</span><strong>AQUEN Fluid Technologies LLP</strong><p>Complete Water &amp; Wastewater Treatment Solutions</p><a href="tel:+919096645119">+91 9096645119 <ArrowRight size={14} /></a><a href="mailto:ceo@aquenfluid.com"><Mail size={14} /> ceo@aquenfluid.com</a><small>Office / factory: Charholi Budruk, Pimpri-Chinchwad, Maharashtra 412105, India.</small></div></div></div></div></section>
    </main>
    <Footer />
  </div>;
}
