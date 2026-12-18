import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import MenuSection from "@/components/sections/menu/MenuSection";
import FeaturesMascotClaims from "@/components/sections/features/FeaturesMascotClaims";
import AboutTiltedPhotoStory from "@/components/sections/about/AboutTiltedPhotoStory";
import MetricsWaveCounters from "@/components/sections/metrics/MetricsWaveCounters";
import FaqPopRows from "@/components/sections/faq/FaqPopRows";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";

export default function HomePage() {
  return (
    <>
      <LoaderStackLayers
        label="Frying to golden perfection"
      />

      <div id="hero" data-webild-section="HeroPopTrio" data-webild-section-id="HeroPopTrio-1" data-section="hero">
        <HeroPopTrio
          label="Fresh & Crispy"
          title="Golden Crispy Chicken"
          description="Enjoy golden, crunchy fried chicken cooked fresh daily. Visit Crunch House in Grafenwöhr for juicy flavors, signature sauces, and unmatched crunch."
          cta={{
            text: "Explore Menu",
            href: "#menu"
          }}
          introDelay={1.1}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-drumsticks-chicken-menu-view_140725-56867.jpg?_wi=1",
              imageAlt: "crispy fried chicken drumsticks"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tasty-chicken-wings-with-greens-tomatoes-light-background-fries-burger-food-meal-lunch-meat-dinner_140725-156978.jpg?_wi=1",
              imageAlt: "tasty fried chicken wings"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-tenders_123827-36381.jpg",
              imageAlt: "fried chicken tenders in paper basket"
            }
          ]}
          sticker={{
            imageSrc: "https://img.b2bpic.net/free-photo/side-view-chicken-strips-with-black-olive-lettuce-sauce-plate_141793-4859.jpg?_wi=1",
            imageAlt: "fried chicken strips with dipping sauce"
          }}
        />
      </div>

      <div id="menu" data-webild-section="MenuSection" data-webild-section-id="MenuSection-1" data-section="menu">
        <MenuSection
          label="Crispy & Fresh"
          title="Crunch House Speisekarte"
          ariaLabel="Crunch House Speisekarte / Menu"
        />
      </div>

      <div id="features-mascot-claims-1" data-webild-section="FeaturesMascotClaims" data-webild-section-id="FeaturesMascotClaims-1" data-section="features-mascot-claims-1">
        <FeaturesMascotClaims
          label="Why Choose Crunch"
          title="Crunch House Specialties"
          imageSrc="https://img.b2bpic.net/free-photo/plate-chicken-wings-grunge-black-background_1258-200.jpg"
          imageAlt="plate of chicken wings on Grunge black background"
          claimsLeft={[
            "Golden Tenders",
            "100% Fresh Chicken",
            "Hand Breaded Daily"
          ]}
          claimsRight={[
            "Signature Sauces",
            "Crispy Wings & Bites",
            "Golden Fries & Dips"
          ]}
          badge="Fresh Daily"
          stickers={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fried-chicken-with-fried-potatoes-celebration_140725-113376.jpg",
              imageAlt: "Fried chicken with fried potatoes"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fried-chicken-wings-fish-sauce_1150-38140.jpg",
              imageAlt: "Fried chicken wings with sauce"
            }
          ]}
          edges="both"
          topColor="var(--background)"
        />
      </div>

      <div id="about-tilted-photo-story" data-webild-section="AboutTiltedPhotoStory" data-webild-section-id="AboutTiltedPhotoStory-1" data-section="about-tilted-photo-story">
        <AboutTiltedPhotoStory
          label="Our Story"
          title="Crispy Chicken Passion"
          description="Crunch House in Grafenwöhr delivers fresh, golden fried chicken crafted with secret seasonings and delicious signature marinades. Stop by for an unforgettable dining experience!"
          facts={[
            "Fresh daily",
            "Crispy & Juicy",
            "Secret spice",
            "100% fresh"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-bowl-with-delicious-boneless-chicken_23-2149972958.jpg",
              imageAlt: "High angle bowl with delicious boneless chicken"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-fried-chicken-slate-with-french-fries-sauce_23-2148646640.jpg",
              imageAlt: "High angle of fried chicken on slate with french fries and sauce"
            }
          ]}
          sticker={{
            imageSrc: "https://img.b2bpic.net/free-photo/hot-crispy-fried-chicken-wings-with-steam_84443-81926.jpg",
            imageAlt: "Hot Crispy Fried Chicken Wings with Steam",
            cutout: false
          }}
          ariaLabel="About Crunch Fried Chicken"
        />
      </div>

      <div id="metrics-wave-counters" data-webild-section="MetricsWaveCounters" data-webild-section-id="MetricsWaveCounters-1" data-section="metrics-wave-counters">
        <MetricsWaveCounters
          label="Our Quality"
          title="Crispy Excellence Daily"
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Fresh Chicken"
            },
            {
              value: 12,
              suffix: "+",
              label: "Signature Sauces & Dips"
            },
            {
              value: 100,
              suffix: "%",
              label: "Cooked Fresh To Order"
            }
          ]}
          edges="top"
          topColor="var(--background)"
        />
      </div>

      <div id="faq-pop-rows" data-webild-section="FaqPopRows" data-webild-section-id="FaqPopRows-1" data-section="faq-pop-rows">
        <FaqPopRows
          label="FAQ & Hours"
          title="Frequently Asked Questions"
          items={[
            {
              question: "Where is Crunch House located?",
              answer: "Crunch House is located at Alte Amberger Straße 21, 92655 Grafenwöhr. Phone: +49 152 59469524."
            },
            {
              question: "What are your opening hours?",
              answer: "We are open Monday, Wednesday, Thursday & Friday: 11:30–13:30 & 17:00–22:00. Saturday & Sunday: 12:00–14:30 & 17:00–22:00. We are CLOSED on Tuesday."
            },
            {
              question: "What chicken options do you offer?",
              answer: "We offer Wings, Tenders, Bites, and Mix Boxes in Small, Medium, and Large portions. You can order them Plain, tossed In Sauce (Original, Sweet Chili, Cheddar Cheese, Bourbon BBQ, Hot Chili), or Half & Half!"
            },
            {
              question: "Is your chicken cooked fresh to order?",
              answer: "Yes! Every batch is seasoned, hand-breaded, and fried fresh to golden perfection so every piece arrives hot and super crispy."
            }
          ]}
          edges="both"
          ariaLabel="Frequently Asked Questions"
          topColor="var(--deep)"
        />
      </div>
    </>
  );
}
