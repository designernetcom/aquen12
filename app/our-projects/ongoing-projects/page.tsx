"use client";
import {
  Activity,
  Recycle,
  MapPinned,
  ShieldCheck,
  ClipboardList,
  GitBranch,
  Cog,
  Truck,
  FlaskConical,
  CheckCircle2,
  Zap,
  Wrench,
  Quote,
} from "lucide-react";

import Header from "../../layouts/header";
import Footer from "../../layouts/footer";
import "./ongoing-projects.css";








//  section 2

const PEO_CARDS = [
  {
    icon: Activity,
    code: "STAGE 01",
    title: "Current Execution Status",
    text: "Each project is shown with its current stage so visitors can understand whether the work is in engineering, manufacturing, dispatch, installation, pre-commissioning or trial-run preparation.",
  },
  {
    icon: Recycle,
    code: "STAGE 02",
    title: "Treatment Technologies Covered",
    text: "Ongoing work includes sewage treatment, effluent treatment, oil-water separation, RO, DM, UF, filtration, water recycling, reuse and zero liquid discharge solutions.",
  },
  {
    icon: MapPinned,
    code: "STAGE 03",
    title: "Site-Based Coordination",
    text: "Layouts, piping routes, civil readiness, equipment access, electrical panels, instruments and utility connections are coordinated according to actual site conditions.",
  },
  {
    icon: ShieldCheck,
    code: "STAGE 04",
    title: "Commissioning-Ready Delivery",
    text: "Execution is planned around outlet quality, reuse goals, compliance norms, hydraulic performance, operator safety and long-term serviceability after handover.",
  },
];


// section 3

const EXJ_STEPS = [
  {
    icon: ClipboardList,
    title: "Site Survey & Inlet Data Review",
    text: "Water, sewage or effluent samples, flow variation, peak load, oil & grease, COD/BOD, TDS, hardness, silica and reuse targets are reviewed before finalizing the execution approach.",
  },
  {
    icon: GitBranch,
    title: "Process Route Finalization",
    text: "The treatment line is selected as per application — screening, equalization, biological treatment, clarification, pressure filtration, activated carbon, softening, UF, RO, DM, MEE or ZLD where required.",
  },
  {
    icon: Cog,
    title: "Engineering, BOM & Manufacturing",
    text: "P&ID, GA drawings, tank sizing, pressure vessels, pumps, blowers, dosing systems, valves, instruments, MCC/PLC panels and skid assemblies are prepared and manufactured under quality checks.",
  },
  {
    icon: Truck,
    title: "Dispatch, Site Installation & Piping",
    text: "Equipment is dispatched stage-wise and installed with interconnecting piping, cable routing, dosing connections, utility tie-ins, platform access and safety clearances as per approved layout.",
  },
  {
    icon: FlaskConical,
    title: "Pre-Commissioning & Trial Run",
    text: "Hydro testing, flushing, electrical loop checks, dry run, wet run, dosing calibration, membrane protection, biological seeding and automation logic checks are completed before performance trials.",
  },
  {
    icon: CheckCircle2,
    title: "Performance Stabilization & Handover",
    text: "The plant is stabilized for outlet quality, flow rate, pressure, recovery, sludge handling and operator readiness before handover with O&M guidance and service support.",
  },
];


//  section 4

const FZP_ITEMS = [
  {
    icon: ShieldCheck,
    num: "01",
    title: "Compliance-Focused Treatment Output",
    text: "Correct pump sizing, pressure loss control, dosing optimization, membrane protection and instrumentation help reduce power use, chemical waste and operating instability.",
  },
  {
    icon: Zap,
    num: "02",
    title: "Energy & Chemical Efficiency",
    text: "Plants are planned with service access for valves, pumps, blowers, filters, membranes, dosing tanks, instruments and electrical panels so maintenance teams can work safely after commissioning.",
  },
  {
    icon: Wrench,
    num: "03",
    title: "Serviceable Plant Layout",
    text: "Plants are planned with access for valves, pumps, blowers, filters, membranes, dosing tanks, instruments and electrical panels so maintenance teams can work safely and quickly.",
  },
];


// section 5

const ONGOING_PROJECTS = [
  {
    eyebrow: "UF Systems",
    title: "Ultrafiltration Plants",
    image: "/projects/ongoing/uf-systems.webp",
    alt: "Ultrafiltration systems shown across six ongoing project stages",
    summary:
      "UF systems shown from civil work through equipment installation and completed plant delivery.",
  },
  {
    eyebrow: "STP · MBBR",
    title: "STP MBBR Plants",
    image: "/projects/ongoing/stp-mbbr.webp",
    alt: "STP MBBR projects shown across civil work and electro-mechanical installation stages",
    summary:
      "MBBR sewage treatment projects covering civil construction, installation and commissioning-ready plants.",
  },
  {
    eyebrow: "STP · SBR",
    title: "STP SBR Plants",
    image: "/projects/ongoing/stp-sbr.webp",
    alt: "STP SBR project stages including civil work, treatment equipment and completed installation",
    summary:
      "SBR-based STP execution with reactor tanks, tertiary treatment, controls and complete plant integration.",
  },
  {
    eyebrow: "Water Softening",
    title: "Water Softener Systems",
    image: "/projects/ongoing/water-softener.webp",
    alt: "Water softener vessel and pump skid installations across multiple project sites",
    summary:
      "Softener vessels, pumps, regeneration systems and site installations for reliable process-water conditioning.",
  },
  {
    eyebrow: "DM Plants",
    title: "Demineralization Plants",
    image: "/projects/ongoing/demineralization.webp",
    alt: "Demineralization plant combined units in different capacities",
    summary:
      "Combined DM units designed for dependable demineralized water production across different capacities.",
  },
  {
    eyebrow: "Fabrication",
    title: "MS Vessels, STP & ETP Tanks",
    image: "/projects/ongoing/ms-vessels-stp-etp-tanks.png",
    alt: "MS vessel fabrication, finished vessels, STP tanks and ETP tanks",
    summary:
      "Fabricated MS vessels and lined STP and ETP tanks for complete water and wastewater treatment systems.",
  },
];

// Functions

// Export default

export default function Page() {


  return (
    <div>
      <Header />

      <main>

        <section className="life-hero" id="hero">
          <div className="container">
            <div className="life-hero-grid">
              <div className="life-hero-copy">
                <span className="life-kicker">
                  Ongoing Water &amp; Wastewater Projects Under Execution
                </span>
                <h1>
                  Live Ongoing Projects <span>by Aquen Fluid</span>
                </h1>
                <p>
                  Explore Aquen Fluid projects currently under engineering,
                  manufacturing, installation and commissioning across STP, ETP,
                  RO, DM, UF, OWS, ZLD and water-reuse systems. This page
                  highlights live project categories, capacities, locations,
                  industries and current execution stages.
                </p>
                <div className="life-hero-actions">
                  <a className="btn btn-green" href="#gallery">
                    View Ongoing Projects
                  </a>
                  <a className="btn btn-outline-white" href="#contact-footer">
                    Discuss Your Project
                  </a>
                </div>
              </div>
            </div>
          </div>

          <svg
        className="ch-wave"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,32 C240,64 480,0 720,24 C960,48 1200,72 1440,32 L1440,80 L0,80 Z"
          fill="#fff"
        />
      </svg>
        </section>


   <section className="peo-section" id="culture">
      <div className="peo-container">
        <div className="peo-head">
          <span className="peo-kicker">Live Project Overview</span>
          <h2 className="peo-title">
            <span className="peo-title-line">
              Aquen Fluid Ongoing Projects Show Active Execution
            </span>
            <span className="peo-title-line">
              Across Water &amp; Wastewater Treatment Sites
            </span>
          </h2>
          <p className="peo-sub">
            This page is focused on Aquen Fluid projects where work is currently in progress.
            It covers live water and wastewater treatment assignments moving through
            design review, drawing approval, procurement, manufacturing, dispatch,
            site installation, pre-commissioning and trial-run stages.
          </p>
        </div>
 
        <div className="peo-grid">
          {PEO_CARDS.map((card) => (
            <div className="peo-card" key={card.title}>
              <div className="peo-card-top">
                <div className="peo-card-icon">
                  <card.icon size={24} />
                </div>
                <span className="peo-card-code">{card.code}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>


   <section className="exj-section" id="worklife">
      <div className="exj-grid-bg" aria-hidden="true" />
      <div className="exj-container">
        <div className="exj-head">
          <span className="exj-kicker">How Ongoing Projects Move Forward</span>
          <h2 className="exj-title">
            How Aquen Fluid Tracks Live Treatment Projects from Site Study to Commissioning
          </h2>
          <p className="exj-sub">
            Every ongoing project follows a controlled workflow from site study to
            commissioning readiness. The treatment process and equipment package are
            finalized according to inlet quality, flow load, site space, reuse target,
            discharge requirement and utility availability.
          </p>
        </div>
 
        <div className="exj-timeline">
          {EXJ_STEPS.map((step, i) => (
            <div className="exj-step" key={step.title}>
              {i !== EXJ_STEPS.length - 1 && <span className="exj-step-line" />}
              <div className="exj-step-icon">
                <step.icon size={22} />
              </div>
              <div className="exj-step-body">
                <span className="exj-step-num">Step 0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


    <section className="fzp-section" id="growth">
      <div className="fzp-container">
        <div className="fzp-head">
          <span className="fzp-kicker">Ongoing Project Focus Areas</span>
          <h2 className="fzp-title">
            Live Treatment Projects Planned for Compliance, Reuse and Reliable
            Operation
          </h2>
          <p className="fzp-sub">
            For Aquen Fluid, an ongoing project is not only material movement; it is
            controlled progress across engineering, manufacturing, installation
            quality, testing and operational readiness.
          </p>
        </div>
 
        <div className="fzp-banner">
          <div className="fzp-banner-icon">
            <Quote size={22} />
          </div>
          <div>
            <h3>
              From process approval to manufacturing, site erection and
              pre-commissioning, Aquen Fluid focuses on hydraulic balance, treatment
              efficiency, automation logic, safety access and long-term plant
              reliability.
            </h3>
            <p>
              Ongoing STP, ETP, OWS, RO, DM, UF, ZLD and filtration projects are
              configured to meet discharge, reuse, process-water or recycling
              targets based on actual application requirements.
            </p>
          </div>
        </div>
 
        <div className="fzp-panels">
          {FZP_ITEMS.map((item) => (
            <div className="fzp-panel" key={item.title}>
              <span className="fzp-panel-ghost">{item.num}</span>
              <div className="fzp-panel-icon">
                <item.icon size={22} />
              </div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>


    <section className="lpd-section" id="gallery">
      <div className="lpd-container">
        <div className="lpd-head">
          <span className="lpd-kicker">Ongoing Project Categories</span>
          <h2 className="lpd-title">Aquen Fluid Ongoing Project Portfolio</h2>
          <p className="lpd-sub">
            Explore six project categories covering water treatment, sewage treatment,
            process-water conditioning and fabricated treatment equipment.
          </p>
        </div>

        <div className="lpd-grid">
          {ONGOING_PROJECTS.map((project, index) => (
            <article className="lpd-card" key={project.title}>
              <div className="lpd-card-media">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading={index < 2 ? "eager" : "lazy"}
                />
                <span className="lpd-card-badge">{project.eyebrow}</span>
              </div>
              <div className="lpd-card-body">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>


    {/* <section className="icb-section" id="industry-cta">
      <div className="icb-container">
        <div className="icb-panel">
          <div className="icb-copy">
            <span className="icb-tag">Let's Talk</span>
            <h2 className="icb-title">
              Discuss Your Industry Requirement with Our Experts
            </h2>
            <p className="icb-sub">
              Whether you are planning a new plant, upgrading an existing system or improving reuse and compliance performance, our team can help define the right solution for your industry.
            </p>
          </div>
 
          <div className="icb-actions">
            <a className="icb-btn icb-btn--quote" href="#contact-footer">
              Get a Quote <ArrowRight size={16} />
            </a>
            <a
              className="icb-btn icb-btn--whatsapp"
              href="https://wa.me/918888889611"
              rel="noopener"
              target="_blank"
            >
              <MessageCircle size={16} /> Talk to an Expert
            </a>
            <div className="icb-note">
              <Clock size={14} />
              Typical response within 24 hours
            </div>
          </div>
        </div>
      </div>
    </section> */}

      </main>

      <Footer />
    </div>
  );
}
