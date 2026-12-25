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
import "./projects-completed.css";








//  section 2

const PEO_CARDS = [
  {
    icon: Activity,
    code: "DELIVERY 01",
    title: "Delivered Plant Performance",
    text: "Completed projects are presented with their treatment application, site reference and installation status so visitors can see proven delivery outcomes.",
  },
  {
    icon: Recycle,
    code: "DELIVERY 02",
    title: "Treatment Applications Delivered",
    text: "The completed portfolio covers iron removal, fluoride removal, reverse osmosis and hospital water-treatment installations.",
  },
  {
    icon: MapPinned,
    code: "DELIVERY 03",
    title: "Site Execution Across India",
    text: "Site references span Assam, Bihar, Punjab, Rajasthan and Kashmir, demonstrating field execution across different climates and operating conditions.",
  },
  {
    icon: ShieldCheck,
    code: "DELIVERY 04",
    title: "Handover & Service Readiness",
    text: "Each installation is completed with practical access, controls and service considerations to support reliable operation after handover.",
  },
];


// section 3

/*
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
*/


const EXJ_STEPS_COMPLETED = [
  {
    icon: ClipboardList,
    title: "Site Survey & Water Analysis",
    text: "Inlet water quality, flow, iron, fluoride, hardness, TDS and end-use requirements are reviewed before the treatment route is finalized.",
  },
  {
    icon: GitBranch,
    title: "Process Design & Equipment Selection",
    text: "The process route, vessel material, filtration media, pumps, controls and capacity are selected for the required treatment outcome.",
  },
  {
    icon: Cog,
    title: "Fabrication, Assembly & Testing",
    text: "Treatment vessels, skids, piping and electrical panels are fabricated, assembled and tested before dispatch to the project site.",
  },
  {
    icon: Truck,
    title: "Site Installation & Commissioning",
    text: "Equipment is installed with interconnecting piping, electrical connections, testing and commissioning support at the customer site.",
  },
  {
    icon: FlaskConical,
    title: "Performance Verification",
    text: "The completed plant is checked against flow, pressure and treated-water quality requirements during the trial and stabilization period.",
  },
  {
    icon: CheckCircle2,
    title: "Handover & Service Support",
    text: "Operators receive the completed system with operating guidance, service access and ongoing support for dependable plant performance.",
  },
];

//  section 4

const FZP_ITEMS = [
  {
    icon: ShieldCheck,
    num: "01",
    title: "Verified Treatment Performance",
    text: "Completed plants are evaluated for flow, pressure and treated-water quality against the intended application requirements.",
  },
  {
    icon: Zap,
    num: "02",
    title: "Built for Serviceability",
    text: "Vessels, pumps, controls, piping and panels are arranged for safe access, maintenance and dependable long-term operation.",
  },
  {
    icon: Wrench,
    num: "03",
    title: "Operational Handover Ready",
    text: "Completed installations are supported with operating guidance, commissioning checks and service support for the customer team.",
  },
];


// section 5

const COMPLETED_PROJECTS = [
  {
    eyebrow: "Iron Removal",
    title: "Iron Removal Plant Installations",
    image: "/projects/completed/iron-removal.png",
    alt: "Completed and in-progress iron removal plant installations across India",
    summary:
      "FRP, MSEP and MSRL iron-removal systems delivered across multiple sites and capacities.",
  },
  {
    eyebrow: "Fluoride Removal",
    title: "Fluoride Removal Plant Installations",
    image: "/projects/completed/fluoride-removal.png",
    alt: "Completed and in-progress fluoride removal plant installations across India",
    summary:
      "Fluoride-removal plants with site-wise water-quality results and capacities from 10 to 50 cubic metres per hour.",
  },
  {
    eyebrow: "Double Pass RO",
    title: "Completed RO Installations",
    image: "/projects/completed/completed-ro-installations.png",
    alt: "Completed double-pass RO installations at hospitals and factories",
    summary:
      "Completed double-pass RO systems installed for hospitals, pharmaceutical, chemical and food-processing facilities.",
  },
  {
    eyebrow: "Hospital Water Treatment",
    title: "Kashmir Hospital RO Projects",
    image: "/projects/completed/kashmir-hospitals-ro.png",
    alt: "Completed and in-progress hospital RO installations in Kashmir",
    summary:
      "Hospital RO installations across Kashmir, including completed handovers and current commissioning-stage references.",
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
                  Completed Water &amp; Wastewater Projects
                </span>
                <h1>
                  Completed Projects <span>by Aquen Fluid</span>
                </h1>
                <p>
                  Explore completed Aquen Fluid installations across iron removal,
                  fluoride removal, reverse osmosis and hospital water-treatment
                  systems. This page highlights delivered project references,
                  applications, site locations and treatment capacities.
                </p>
                <div className="life-hero-actions">
                  <a className="btn btn-green" href="#gallery">
                    View Completed Projects
                  </a>
                  <a className="btn btn-outline-white" href="#contact-footer">
                    Plan Your Project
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
          <span className="peo-kicker">Completed Project Portfolio</span>
          <h2 className="peo-title">
            <span className="peo-title-line">
              Aquen Fluid Completed Projects Demonstrate Proven Site Delivery
            </span>
            <span className="peo-title-line">
              Across Water &amp; Wastewater Treatment Sites
            </span>
          </h2>
          <p className="peo-sub">
            This page presents completed Aquen Fluid installations and selected
            commissioning-stage references. It covers water-treatment systems
            delivered for municipal, industrial and hospital applications across
            multiple regions of India.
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
          <span className="exj-kicker">How Completed Projects Reach Handover</span>
          <h2 className="exj-title">
            From Design to Successful Treatment-Plant Handover
          </h2>
          <p className="exj-sub">
            Each completed installation follows a controlled route from site survey
            and process design through fabrication, installation, commissioning,
            performance verification and operator handover.
          </p>
        </div>
 
        <div className="exj-timeline">
          {EXJ_STEPS_COMPLETED.map((step, i) => (
            <div className="exj-step" key={step.title}>
              {i !== EXJ_STEPS_COMPLETED.length - 1 && <span className="exj-step-line" />}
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
          <span className="fzp-kicker">Completed Project Highlights</span>
          <h2 className="fzp-title">
            Delivered Treatment Systems Built for Reliable Operation
          </h2>
          <p className="fzp-sub">
            Completed projects demonstrate the Aquen Fluid approach to process
            selection, equipment quality, site execution, commissioning and
            long-term serviceability.
          </p>
        </div>
 
        <div className="fzp-banner">
          <div className="fzp-banner-icon">
            <Quote size={22} />
          </div>
          <div>
            <h3>
              From process approval to fabrication, site erection and commissioning,
              Aquen Fluid focuses on hydraulic balance, treatment efficiency,
              automation logic, safety access and long-term plant reliability.
            </h3>
            <p>
              The completed portfolio includes iron-removal, fluoride-removal,
              reverse-osmosis and hospital water-treatment systems delivered for
              demanding field applications.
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
          <span className="lpd-kicker">Completed Project Categories</span>
          <h2 className="lpd-title">Aquen Fluid Completed Project Portfolio</h2>
          <p className="lpd-sub">
            Explore completed installation references across iron removal, fluoride
            removal, reverse osmosis and hospital water-treatment systems.
          </p>
        </div>

        <div className="lpd-grid">
          {COMPLETED_PROJECTS.map((project, index) => (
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
