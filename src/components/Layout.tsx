import { Outlet } from "react-router-dom";
import NavbarPillMenu from "@/components/navbars/NavbarPillMenu";
import FooterJuggleWordmark from "@/components/sections/footer/FooterJuggleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="panel" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillMenu
          brand="Crunch"
          navItems={[
            {
              name: "Menu",
              href: "#menu"
            },
            {
              name: "About",
              href: "#about-tilted-photo-story"
            },
            {
              name: "Reviews",
              href: "#testimonial-bubble-carousel"
            },
            {
              name: "Contact",
              href: "#faq-pop-rows"
            }
          ]}
          cta={{
            text: "Visit Us",
            href: "#faq-pop-rows"
          }}
          note="Fresh, crispy & juicy fried chicken served daily"
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="panel" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="contact" data-section="footer">
        <FooterJuggleWordmark
          brand="Crunch"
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
              text: "Visit Us",
              href: "#faq-pop-rows"
            }
          ]}
          copyright="© 2026 Crunch Fried Chicken. All rights reserved."
          tagline="Fresh, crispy, and juicy fried chicken served fresh daily."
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
      </footer>
    </div>
  );
}
