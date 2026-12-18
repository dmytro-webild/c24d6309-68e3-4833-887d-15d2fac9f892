import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavbarPillMenu from "@/components/navbars/NavbarPillMenu";
import FooterJuggleWordmark from "@/components/sections/footer/FooterJuggleWordmark";
import CookieConsent from "@/components/ui/CookieConsent";
import PrivacyPolicyModal from "@/components/ui/PrivacyPolicyModal";

export default function Layout() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="panel" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillMenu
          brand="Crunch House"
          navItems={[
            {
              name: "Menu",
              href: "#menu"
            },
            {
              name: "Specialties",
              href: "#features-mascot-claims-1"
            },
            {
              name: "About Us",
              href: "#about-tilted-photo-story"
            },
            {
              name: "Hours & Info",
              href: "#faq-pop-rows"
            }
          ]}
          cta={{
            text: "View Menu",
            href: "#menu"
          }}
          note="Alte Amberger Straße 21, Grafenwöhr • Tel: +49 152 59469524"
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="panel" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="contact" data-section="footer">
        <FooterJuggleWordmark
          brand="Crunch House"
          links={[
            {
              text: "Menu",
              href: "#menu"
            },
            {
              text: "Specialties",
              href: "#features-mascot-claims-1"
            },
            {
              text: "About Us",
              href: "#about-tilted-photo-story"
            },
            {
              text: "Hours & Contact",
              href: "#faq-pop-rows"
            }
          ]}
          copyright="© 2026 Crunch House Fried Chicken. Alte Amberger Straße 21, 92655 Grafenwöhr • Tel: +49 152 59469524"
          tagline="Fresh, crispy, and juicy fried chicken served daily in Grafenwöhr."
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-drumsticks-chicken-menu-view_140725-56867.jpg?_wi=2",
              imageAlt: "Crispy fried chicken drumsticks"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pieces-fried-chicken-black-background_23-2147717050.jpg",
              imageAlt: "Fried chicken wings on dark plate"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-chicken-strips-with-black-olive-lettuce-sauce-plate_141793-4859.jpg?_wi=2",
              imageAlt: "Fried chicken strips with dipping sauce"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tasty-chicken-wings-with-greens-tomatoes-light-background-fries-burger-food-meal-lunch-meat-dinner_140725-156978.jpg?_wi=2",
              imageAlt: "Tasty fried chicken wings"
            }
          ]}
        />
        <div className="py-4 bg-black/40 text-center text-[length:var(--text-small)] text-muted-foreground border-t border-border/30">
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="hover:text-accent transition-colors underline cursor-pointer"
          >
            Privacy Policy & Cookie Settings / Datenschutz & Cookies
          </button>
        </div>
      </footer>

      <CookieConsent onOpenPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyPolicyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
