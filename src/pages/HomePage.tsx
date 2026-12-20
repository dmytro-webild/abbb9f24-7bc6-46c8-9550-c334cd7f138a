import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import FullSiteNeuralBackground from "@/components/kit/FullSiteNeuralBackground";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />
      <FullSiteNeuralBackground />

      <LoaderChipFill
        label="GrowthMind AI"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Neural Network AI Platform"
          title="Neural Intelligence. Mind Amplified."
          description="Unlock the future of artificial intelligence with GrowthMind AI's adaptive neural network architecture and interactive deep learning environment."
          showNeuralNet={true}
          primaryButton={{
            text: "Get Started",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
          kpis={[
            {
              label: "Graduation Rate",
              value: "98%",
              delta: "+5%",
              trend: [
                88,
                90,
                92,
                94,
                95,
                98
              ]
            },
            {
              label: "Verified Skills",
              value: "5k+",
              delta: "+1.2k"
            },
            {
              label: "Active Learners",
              value: "12,400",
              delta: "+24%",
              trend: [
                8000,
                9200,
                10100,
                11000,
                12400
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="We bridge the gap between human potential and artificial intelligence through immersive, high-quality courseware and interactive simulations."
          items={[
            {
              icon: "sparkles",
              title: "Adaptive Learning Engine",
              description: "Personalized AI curriculum that adjusts to your pace and learning goals."
            },
            {
              icon: "graduation-cap",
              title: "Industry Mentorship",
              description: "Learn directly from senior AI engineers and research scientists in live tracks."
            },
            {
              icon: "trophy",
              title: "Verified Skills Output",
              description: "Build production-ready AI projects with verified certifications for career advancement."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Learning Evolution"
          title="Designed for Results"
          description="Experience our adaptive curriculum tailored to your unique learning path."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/abstract-techno-low-poly-background-with-dark-connecting-dots-lines_1048-6127.jpg"
          items={[
            {
              tag: "Curriculum",
              title: "Adaptive AI Modules",
              description: "Smart algorithms tailor lessons to your current technical proficiency.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-smiley-woman-using-tablet_23-2148793484.jpg",
              imageAlt: "Side view of smiley woman using tablet",
              tags: [
                "AI",
                "Learning"
              ]
            },
            {
              title: "Graduation Rate",
              description: "Students successfully completing tech leadership benchmarks.",
              value: "98%",
              valueLabel: "completion rate"
            },
            {
              title: "Real-Time Simulations",
              description: "Interactive lab environments for instant feedback on code and architecture.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-abstract-background-with-flowing-particle-waves_1048-18503.jpg",
              imageAlt: "3D abstract background with flowing particle waves",
              tags: [
                "Interactive",
                "Core"
              ]
            },
            {
              title: "Precision Skill Tracking",
              description: "Monitor real-time mastery across algorithms and neural network design.",
              rows: [
                {
                  label: "Neural Networks",
                  value: "Mastered"
                },
                {
                  label: "Deep Learning",
                  value: "In Progress"
                },
                {
                  label: "Model Deployment",
                  value: "Verified"
                }
              ]
            },
            {
              title: "Verified Skills",
              description: "Industry-aligned certificates earned by tech leaders worldwide.",
              value: "5k+",
              valueLabel: "credentials issued"
            },
            {
              tag: "Analytics",
              title: "Performance Insights",
              description: "Detailed breakdown of learning speed and retention metrics.",
              tags: [
                "Analytics",
                "Growth"
              ]
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          linkLabel="Explore Platform"
          title="Premium Learning Environment"
          items={[
            {
              title: "Cloud Sync",
              tag: "Feature",
              date: "2026",
              description: "Seamless learning state synchronization across all your devices.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-render-network-communications-background-with-low-poly-plexus-design_1048-15687.jpg",
              imageAlt: "3D render of a network communications background with low poly plexus design"
            },
            {
              title: "Adaptive Dark UI",
              tag: "Interface",
              date: "2026",
              description: "Precision-engineered interface designed for intensive late-night study sessions.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/glowing-screen-advanced-technology-digital-remix_53876-124692.jpg",
              imageAlt: "Glowing screen advanced technology digital remix"
            },
            {
              title: "AI Copilot",
              tag: "Intelligence",
              date: "2026",
              description: "On-demand intelligent tutoring and instant feedback on your code and projects.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-low-poly-abstract-background-with-shallow-depth-field_1048-10653.jpg",
              imageAlt: "3D low poly abstract background with shallow depth of field"
            },
            {
              title: "Peer Collaboration",
              tag: "Community",
              date: "2026",
              description: "Collaborate with high-performing tech learners in synchronized virtual workspaces.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-diverse-colleagues-handshaking-celebrating-successful-teamwork-thanking-help_1163-5116.jpg",
              imageAlt: "Smiling diverse colleagues handshaking celebrating successful teamwork, thanking for help"
            },
            {
              title: "Verified Certification",
              tag: "Credentials",
              date: "2026",
              description: "Industry-recognized credentials validating your mastery of modern AI technologies.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/glowing-green-checkmark-success-symbol-dark-cosmic-background_84443-91492.jpg",
              imageAlt: "glowing green checkmark success symbol on dark cosmic background"
            },
            {
              title: "Offline Storage",
              tag: "Access",
              date: "2026",
              description: "Download modules and continue your technical education anywhere without limits.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-medic-gives-insight-diagnostic-reports-patient_482257-116757.jpg",
              imageAlt: "Professional medic gives insight on diagnostic reports for patient"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Success Stories"
          title="Learner Excellence"
          items={[
            {
              company: "TechStream",
              quote: "The adaptive AI curriculum allowed our analytics team to master neural networks in weeks. GrowthMind AI's hands-on projects directly accelerated our model deployment.",
              name: "Elena V.",
              role: "Data Analyst",
              imageSrc: "https://img.b2bpic.net/free-photo/female-business-analyst-looking-dashboard-with-company-research-results-laptop-screen-remote-corporate-worker-analyzing-diagrams-pie-charts-computer-home-office-evening_482257-48383.jpg",
              stats: [
                {
                  label: "Graduation rate",
                  value: "98%"
                },
                {
                  label: "Verified skills",
                  value: "5k+"
                }
              ]
            },
            {
              company: "FutureAI",
              quote: "GrowthMind AI gave me the practical deep learning skills needed to transition into senior engineering. The interactive simulations were unmatched.",
              name: "Marcus T.",
              role: "AI Engineer",
              imageSrc: "https://img.b2bpic.net/free-photo/male-developer-entering-binary-data-terminal-panel_482257-75385.jpg",
              stats: [
                {
                  label: "Course completion",
                  value: "98%"
                },
                {
                  label: "Career leap",
                  value: "Senior Role"
                }
              ]
            },
            {
              company: "Innovate",
              quote: "Our entire engineering department upskilled with GrowthMind AI. The structured modules and high-performance learning environment delivered immediate ROI.",
              name: "Sarah C.",
              role: "Dev Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-satisfied-group-diverse-entrepreneurs-hugging-each-other_482257-118715.jpg",
              stats: [
                {
                  label: "Team certified",
                  value: "45 engineers"
                },
                {
                  label: "Deployment speed",
                  value: "3x faster"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Got Questions?"
          title="Everything You Need"
          highlight="To Know"
          items={[
            {
              title: "What is AI learning?",
              description: "Personalized educational content powered by advanced adaptive algorithms."
            },
            {
              title: "Is it for me?",
              description: "Whether you are a beginner or professional, we provide courses for everyone."
            },
            {
              title: "Do I get a certificate?",
              description: "Yes, every completed path offers a verifiable digital certificate."
            },
            {
              title: "Is it globally valid?",
              description: "Our certifications are recognized by leading global technology firms."
            },
            {
              title: "How long does each path take?",
              description: "Our adaptive learning paths are self-paced, allowing most learners to complete a full track in four to six weeks."
            }
          ]}
          help={{
            label: "Support",
            title: "Still have questions?",
            description: "Owen Brooks and our admissions team respond within an hour.",
            cta: {
              text: "Talk to support",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-smiling-female-trendy-summer-jeans-top-clothes-sexy-carefree-woman-posing-near-blue-wall-studio-positive-brunette-model-having-funcheerful-happy_158538-24942.jpg",
            imageAlt: "Young beautiful smiling female in trendy summer jeans and top clothes Sexy carefree woman posing near blue wall in studio Positive brunette model having funCheerful and happy"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          submitText="Submit Inquiry"
          successText="Thank you. Our admissions team will reach out shortly."
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
          fields={{
            name: "Full Name",
            email: "Work Email",
            company: "Organization",
            message: "Your Learning Goals"
          }}
          placeholders={{
            name: "Alex Morgan",
            email: "alex@company.com",
            company: "Company or Institution",
            message: "Tell us about your learning background and objectives."
          }}
          title="Accelerate Your Future with GrowthMind AI"
        />
      </div>
    </>
  );
}
