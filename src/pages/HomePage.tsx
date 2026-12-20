import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import LightCurtainHero from "@/components/showcase/LightCurtainHero";
import WarpGradientBackground from "@/components/showcase/WarpGradientBackground";
import ParticleBento from "@/components/showcase/ParticleBento";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import MarkerText from "@/components/kit/MarkerText";
import BeamsBackground from "@/components/kit/BeamsBackground";
import HeroTelemetryBar from "@/components/sections/hero/HeroTelemetryBar";
import InteractiveLabSandbox from "@/components/sections/features/InteractiveLabSandbox";

const heroColours: [number, string][] = [
  [0.18, "#030712"],
  [0.28, "#0369a1"],
  [0.35, "#0284c7"],
  [0.45, "#38bdf8"],
  [0.55, "#818cf8"],
  [0.65, "#6366f1"],
  [0.78, "#312e81"],
  [0.9, "#090d16"],
  [1.0, "#030712"],
];

const platformCards = [
  {
    title: "Machine Learning Architectures",
    description: "Deep dive into transformers, neural networks, and scalable model optimization.",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-beautiful-optical-fiber-details_23-2149212553.jpg",
    imageAlt: "Close up on beautiful optical fiber details"
  },
  {
    title: "Full-Stack AI Engineering",
    description: "Build robust AI applications with modern vector databases and microservices.",
    imageSrc: "https://img.b2bpic.net/free-photo/futurism-perspective-digital-nomads-lifestyle_23-2151252418.jpg",
    imageAlt: "Futurism perspective of digital nomads lifestyle"
  },
  {
    title: "Autonomous AI Agents",
    description: "Architect multi-agent systems with self-correcting task execution loops.",
    imageSrc: "https://img.b2bpic.net/free-photo/shoot-fantastic-alien_23-2151648297.jpg",
    imageAlt: "Shoot of fantastic alien"
  },
  {
    title: "Adaptive Data Analytics",
    description: "Real-time telemetry and predictive data pipelines for intelligent platforms.",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg",
    imageAlt: "Close up hands holding tablet"
  },
  {
    title: "Cloud Native AI Infrastructure",
    description: "Scale distributed GPU clusters and low-latency inference endpoints globally.",
    imageSrc: "https://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301603.jpg",
    imageAlt: "Optical fiber background"
  }
];

const testimonialsData = [
  {
    quote: "GrowthMind AI completely reshaped how I master complex algorithms. The adaptive feedback loop cut my learning curve in half.",
    name: "Alex Rivera",
    role: "Senior AI Engineer, NeuralScale",
    logoText: "NeuralScale",
    mark: "pills" as const
  },
  {
    quote: "The real-time interactive lab simulations felt like pair-programming with a world-class principal architect. Simply unmatched!",
    name: "Dr. Elena Rostova",
    role: "Lead Researcher, Quantum Mind Labs",
    logoText: "Quantum Mind",
    mark: "diamond" as const
  },
  {
    quote: "From zero neural network experience to deploying autonomous agents in production in record time. Transformative platform.",
    name: "Marcus Vance",
    role: "Tech Lead, Apex Systems",
    logoText: "Apex Tech",
    mark: "circle" as const
  }
];

export default function HomePage() {
  return (
    <div className="relative isolate">
      {/* Dynamic Laser Beams Background across page */}
      <BeamsBackground lines={54} beams={48} className="fixed inset-0 z-0 opacity-40 pointer-events-none" />

      <NameWipeLoader name="GrowthMind AI" />

      {/* Section 1: Hero */}
      <div id="hero" data-section="hero" data-webild-section="Hero" className="relative z-10">
        <WarpGradientBackground palette="glacier" speed={0.4} pointerStrength={1.6} className="w-full">
          <LightCurtainHero
            title={"Personalized AI Education\nEngineered for Mastery"}
            tag="Next-Gen Adaptive Learning Platform"
            description="GrowthMind AI dynamically maps your skills, pinpoints knowledge gaps, and adapts every lesson in real-time to accelerate your tech career."
            primaryButton={{ text: "Explore Platform", href: "#services" }}
            secondaryButton={{ text: "Get Started Free", href: "#contact-dark-form-card" }}
            colours={heroColours}
          />
        </WarpGradientBackground>
      </div>

      {/* Hero Live Telemetry Metric Strip */}
      <HeroTelemetryBar />

      {/* Section 2: Features / Core Intelligence */}
      <div id="services" data-section="services" data-webild-section="Services" className="relative z-10">
        <ParticleBento
          label="Core Intelligence"
          title="Dynamic WebGL & AI Powered Learning Engine"
          primaryButton={{ text: "View Course Modules", href: "#gallery-tilt-cards" }}
          secondaryButton={{ text: "Enroll Now", href: "#contact-dark-form-card" }}
          items={[
            { title: "Adaptive Learning Engine", tags: ["Adaptive", "Real-Time AI"], shape: "screen" },
            { title: "Interactive Lab Simulations", tags: ["Hands-on", "Live Code"], shape: "code" },
            { title: "Precision Skill Matrix", tags: ["Analytics", "Gap Tracking"], shape: "chart" },
            { title: "Global Knowledge Mesh", tags: ["Global", "Mentorship"], shape: "globe" },
            { title: "Verified Skill Badges", tags: ["Certifications", "Career"], shape: "bag" },
            { title: "Personalized Curriculum", tags: ["Custom Paths", "Mentorship"], shape: "pen" }
          ]}
        />
      </div>

      {/* Section 2.5: Interactive Lab Simulator Sandbox */}
      <div id="sandbox-simulator" data-section="sandbox-simulator" data-webild-section="Features" className="relative z-10">
        <InteractiveLabSandbox />
      </div>

      {/* Section 3: Platform Showcase */}
      <div id="gallery-tilt-cards" data-section="gallery-tilt-cards" className="relative z-10 py-[var(--section-space)] bg-background/80 backdrop-blur-sm text-foreground overflow-hidden border-t border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center mb-12 text-center">
          <p className="rounded-full bg-sky-500/10 border border-sky-500/20 px-4 py-1 text-[length:var(--text-label)] font-medium leading-[1.5] text-sky-400 whitespace-nowrap shadow-sm">
            Curriculum Spotlight
          </p>
          <MarkerText as="h2" color="var(--foreground)" className="mt-5 max-w-[16em] font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]">
            Master Cutting-Edge AI Domains
          </MarkerText>
          <p className="mt-3 max-w-xl font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            Explore interactive modules engineered by industry experts to take you from fundamentals to production deployment.
          </p>
        </div>
        <SpatialCardSlider items={platformCards} autoplay={6} prevLabel="Previous" nextLabel="Next" />
      </div>

      {/* Section 4: Learners / Testimonials */}
      <div id="customers" data-section="customers" className="relative z-10 py-[var(--section-space)] bg-background/90 backdrop-blur-sm border-y border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center mb-16 text-center">
          <p className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-4 py-1 text-[length:var(--text-label)] font-medium leading-[1.5] text-indigo-300 whitespace-nowrap shadow-sm">
            Learner Stories
          </p>
          <MarkerText as="h2" color="var(--foreground)" className="mt-5 max-w-[16em] font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]">
            Trusted by Engineers & Researchers
          </MarkerText>
        </div>
        <LogoCardTestimonials items={testimonialsData} autoplay={7} />
      </div>

      {/* Section 5: FAQ */}
      <div id="faq-tray-accordion-1" data-section="faq-tray-accordion-1" data-webild-section="FAQ" className="relative z-10">
        <FaqTrayAccordion
          tag="FAQ"
          title="Frequently Asked Questions"
          highlight="Questions"
          items={[
            {
              title: "How does the Adaptive Learning Engine work?",
              description: "Our AI continuously evaluates your comprehension in real-time. If you struggle with a concept, it generates custom explanations, interactive visualizer labs, and targeted practice problems tailored to your unique learning pace."
            },
            {
              title: "What prerequisites are needed to get started?",
              description: "GrowthMind AI accommodates learners at all levels. Beginners can start with foundational Python and math paths, while experienced engineers can jump directly into advanced LLM orchestration and deep learning."
            },
            {
              title: "Are the certificates industry-recognized?",
              description: "Yes! Every completed learning path issues a cryptographically verifiable skill badge and portfolio certification that showcases your hands-on code projects to top hiring partners."
            },
            {
              title: "Can organizations use GrowthMind AI for team upskilling?",
              description: "Absolutely. We offer enterprise dashboards, team skill matrices, custom curriculum authoring, and dedicated mentor support for technology organizations."
            }
          ]}
        />
      </div>

      {/* Section 6: Contact / Enrollment */}
      <div id="contact-dark-form-card" data-section="contact-dark-form-card" data-webild-section="Contact" className="relative z-10">
        <ContactDarkFormCard
          title="Accelerate Your Career with GrowthMind AI"
          formTitle="Request Learning Access"
          fields={{
            name: "Full Name",
            email: "Work Email",
            company: "Company or University",
            message: "Tell us about your learning background and career goals."
          }}
          placeholders={{
            name: "e.g. Sarah Jenkins",
            email: "alex@company.com",
            company: "Tech Corp / University",
            message: "I want to master AI engineering..."
          }}
          imageSrc="https://img.b2bpic.net/free-photo/young-female-adult-listening-therapy-music-working-her-bachelor-paper_482257-123353.jpg"
          imageAlt="Young female adult listening to therapy music and working on her bachelor paper"
        />
      </div>
    </div>
  );
}
