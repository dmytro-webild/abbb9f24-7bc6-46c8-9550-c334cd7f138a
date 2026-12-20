import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import LightCurtainHero from "@/components/showcase/LightCurtainHero";
import ParticleBento from "@/components/showcase/ParticleBento";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import MarkerText from "@/components/kit/MarkerText";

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
    imageSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Futuristic digital neural network visualization screen"
  },
  {
    title: "Full-Stack AI Engineering",
    description: "Build robust AI applications with modern vector databases and microservices.",
    imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Software developer coding on futuristic monitor"
  },
  {
    title: "Autonomous AI Agents",
    description: "Architect multi-agent systems with self-correcting task execution loops.",
    imageSrc: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Artificial intelligence agent graphic rendering"
  },
  {
    title: "Adaptive Data Analytics",
    description: "Real-time telemetry and predictive data pipelines for intelligent platforms.",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Complex data visualization dashboards and analytics"
  },
  {
    title: "Cloud Native AI Infrastructure",
    description: "Scale distributed GPU clusters and low-latency inference endpoints globally.",
    imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    imageAlt: "High-tech glowing datacenter server racks"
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
    <>
      <NameWipeLoader name="GrowthMind AI" />

      {/* Section 1: Hero */}
      <div id="hero" data-section="hero" data-webild-section="Hero">
        <LightCurtainHero
          title={"Personalized AI Education\nEngineered for Mastery"}
          tag="Next-Gen Adaptive Learning Platform"
          description="GrowthMind AI dynamically maps your skills, pinpoints knowledge gaps, and adapts every lesson in real-time to accelerate your tech career."
          primaryButton={{ text: "Explore Platform", href: "#services" }}
          secondaryButton={{ text: "Get Started Free", href: "#contact-dark-form-card" }}
          colours={heroColours}
        />
      </div>

      {/* Section 2: Features / Core Intelligence */}
      <div id="services" data-section="services" data-webild-section="Services">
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

      {/* Section 3: Platform Showcase */}
      <div id="gallery-tilt-cards" data-section="gallery-tilt-cards" className="py-[var(--section-space)] bg-background text-foreground overflow-hidden">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center mb-12 text-center">
          <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] font-medium leading-[1.5] text-secondary-foreground whitespace-nowrap">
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
      <div id="customers" data-section="customers" className="py-[var(--section-space)] bg-background border-y border-border/40">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center mb-16 text-center">
          <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] font-medium leading-[1.5] text-secondary-foreground whitespace-nowrap">
            Learner Stories
          </p>
          <MarkerText as="h2" color="var(--foreground)" className="mt-5 max-w-[16em] font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]">
            Trusted by Engineers & Researchers
          </MarkerText>
        </div>
        <LogoCardTestimonials items={testimonialsData} autoplay={7} />
      </div>

      {/* Section 5: FAQ */}
      <div id="faq-tray-accordion-1" data-section="faq-tray-accordion-1" data-webild-section="FAQ">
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
      <div id="contact-dark-form-card" data-section="contact-dark-form-card" data-webild-section="Contact">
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
          imageSrc="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
          imageAlt="Learner studying with GrowthMind AI"
        />
      </div>
    </>
  );
}
