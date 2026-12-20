import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="GrowthMind AI"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Features",
              href: "#services"
            },
            {
              name: "Platform",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Learners",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Inquire Now",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="GrowthMind AI"
          wordmark="GrowthMind AI"
          columns={[
            {
              title: "Curriculum",
              links: [
                {
                  text: "Adaptive Learning",
                  href: "#services"
                },
                {
                  text: "Learning Environment",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Learner Excellence",
                  href: "#customers"
                },
                {
                  text: "Program FAQ",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Platform",
                  href: "#about"
                },
                {
                  text: "Success Metrics",
                  href: "#customers"
                },
                {
                  text: "Inquire Today",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Verified Skills",
                  href: "#about"
                },
                {
                  text: "Help Center",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Course Inquiry",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@mindflow.ai",
                  href: "mailto:hello@mindflow.ai"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 GrowthMind AI. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
