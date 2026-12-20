import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import LightCurtainHero from "@/components/showcase/LightCurtainHero";
import WarpGradientBackground from "@/components/showcase/WarpGradientBackground";
import GlyphDomeBackground from "@/components/showcase/GlyphDomeBackground";
import GlyphFluidWake from "@/components/showcase/GlyphFluidWake";
import StackingCards3D from "@/components/showcase/StackingCards3D";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import MarkerText from "@/components/kit/MarkerText";
import BeamsBackground from "@/components/kit/BeamsBackground";
import HeroTelemetryBar from "@/components/sections/hero/HeroTelemetryBar";
import InteractiveLabSandbox from "@/components/sections/features/InteractiveLabSandbox";

const heroColours: [number, string][] = [
  [0.18, "#f8fafc"],
  [0.28, "#e0f2fe"],
  [0.35, "#bae6fd"],
  [0.45, "#7dd3fc"],
  [0.55, "#a5b4fc"],
  [0.65, "#c7d2fe"],
  [0.78, "#e0e7ff"],
  [0.9, "#f1f5f9"],
  [1.0, "#f8fafc"],
];

const platformCards = [
  {
    title: "Machine Learning Architectures",
    description: "Deep dive into transformers, neural networks, and scalable model optimization.",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-office-colleagues-watching-project-presentation-together_74855-10013.jpg",
    imageAlt: "Happy office colleagues watching project presentation together"
  },
  {
    title: "Full-Stack AI Engineering",
    description: "Build robust AI applications with modern vector databases and microservices.",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-young-colleagues-sitting-office-coworking-using-laptop_171337-17689.jpg",
    imageAlt: "Happy young colleagues sitting in office coworking using laptop"
  },
  {
    title: "Autonomous AI Agents",
    description: "Architect multi-agent systems with self-correcting task execution loops.",
    imageSrc: "https://img.b2bpic.net/free-photo/female-graphic-designer-writing-paper_1170-1073.jpg",
    imageAlt: "Female graphic designer writing on a paper"
  },
  {
    title: "Adaptive Data Analytics",
    description: "Real-time telemetry and predictive data pipelines for intelligent platforms.",
    imageSrc: "https://img.b2bpic.net/free-photo/students-networking_1098-16123.jpg",
    imageAlt: "Students networking"
  },
  {
    title: "Cloud Native AI Infrastructure",
    description: "Scale distributed GPU clusters and low-latency inference endpoints globally.",
    imageSrc: "https://img.b2bpic.net/free-photo/call-center-agent-helping-customers-regain-access-accounts_482257-126006.jpg",
    imageAlt: "Call center agent helping customers regain access to accounts"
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
        <GlyphDomeBackground colors={["#2a0752", "#9a1ee6", "#c99cf2", "#eeeaf0", "#e1244f"]}>
          <GlyphFluidWake preset="hexRain">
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
          </GlyphFluidWake>
        </GlyphDomeBackground>
      </div>

      {/* Hero Live Telemetry Metric Strip */}
      <HeroTelemetryBar />

      {/* Section 2: Features / Core Intelligence (Stacking Cards 3D) */}
      <div id="services" data-section="services" data-webild-section="Services" className="relative z-10">
        <StackingCards3D
          label="Core Intelligence"
          title="Dynamic WebGL & AI Powered Learning Engine"
          primaryButton={{ text: "View Course Modules", href: "#gallery-tilt-cards" }}
          secondaryButton={{ text: "Enroll Now", href: "#contact-dark-form-card" }}
          items={[
            {
              title: "Adaptive Learning Engine",
              description: "Real-time AI comprehension analysis and custom practice problem generation dynamically tuned to your learning pace.",
              imageSrc: "https://img.b2bpic.net/free-photo/designers-home-office_1098-16201.jpg",
              imageAlt: "Designers in home office",
              tone: "secondary",
            },
            {
              title: "Interactive Lab Simulations",
              description: "Hands-on pair-programming style code sandbox with real-time browser execution and live model feedback.",
              imageSrc: "https://img.b2bpic.net/free-photo/group-young-business-people-working-office_158595-5218.jpg",
              imageAlt: "Group of young business people working in the office",
              tone: "muted",
            },
            {
              title: "Precision Skill Matrix",
              description: "Real-time telemetry tracking skill gaps, concept mastery, and continuous career growth milestones.",
              imageSrc: "https://img.b2bpic.net/free-photo/classmates-writing-learning-study-session_23-2149265749.jpg",
              imageAlt: "Classmates writing and learning during study session",
              tone: "card",
            },
            {
              title: "Global Knowledge Mesh",
              description: "Collaborative mentor network, peer code reviews, and distributed AI research community access.",
              imageSrc: "https://img.b2bpic.net/free-photo/friends-learning-study-group_23-2149257244.jpg",
              imageAlt: "Friends learning in a study group",
              tone: "deep",
            },
            {
              title: "Verified Skill Badges",
              description: "Cryptographically verifiable certificates and portfolio credentials recognized by top technology hiring partners.",
              imageSrc: "https://img.b2bpic.net/free-photo/colleagues-rejoicing-their-work-business-meeting_176420-5091.jpg",
              imageAlt: "Colleagues rejoicing their work at business meeting.",
              tone: "tint",
            },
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
          <p className="rounded-full bg-sky-50 border border-sky-200 px-4 py-1 text-[length:var(--text-label)] font-medium leading-[1.5] text-sky-700 whitespace-nowrap shadow-xs">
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
          <p className="rounded-full bg-indigo-50 border border-indigo-200 px-4 py-1 text-[length:var(--text-label)] font-medium leading-[1.5] text-indigo-700 whitespace-nowrap shadow-xs">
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
          imageSrc="https://img.b2bpic.net/free-photo/cheerful-young-multiethnic-friends-students-outdoors-using-tablet_171337-18178.jpg"
          imageAlt="Cheerful young multiethnic friends students outdoors using tablet"
        />
      </div>
    </div>
  );
}
