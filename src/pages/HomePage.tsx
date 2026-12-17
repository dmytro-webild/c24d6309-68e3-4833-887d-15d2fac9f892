import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import FeaturesMascotClaims from "@/components/sections/features/FeaturesMascotClaims";
import AboutTiltedPhotoStory from "@/components/sections/about/AboutTiltedPhotoStory";
import TestimonialBubbleCarousel from "@/components/sections/testimonial/TestimonialBubbleCarousel";
import MetricsWaveCounters from "@/components/sections/metrics/MetricsWaveCounters";
import FaqPopRows from "@/components/sections/faq/FaqPopRows";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";

export default function HomePage() {
  return (
    <>
      <LoaderStackLayers
        label="Frying to golden perfection"
      />

      <div id="menu" data-webild-section="HeroPopTrio" data-webild-section-id="HeroPopTrio-1" data-section="menu">
        <HeroPopTrio
          label="Fresh & Crispy"
          title="Golden Crispy Chicken"
          description="Enjoy golden, crunchy fried chicken cooked fresh daily. Step inside our local dining spot for juicy flavors and unmatched crunch."
          cta={{
            text: "Visit Us",
            href: "#faq-pop-rows"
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

      <div id="features-mascot-claims-1" data-webild-section="FeaturesMascotClaims" data-webild-section-id="FeaturesMascotClaims-1" data-section="features-mascot-claims-1">
        <FeaturesMascotClaims
          label="Our Menu"
          title="Crunch Specialties"
          imageSrc="https://img.b2bpic.net/free-photo/plate-chicken-wings-grunge-black-background_1258-200.jpg"
          imageAlt="plate of chicken wings on Grunge black background"
          claimsLeft={[
            "Golden Tenders",
            "Fresh Chicken",
            "Hand Breaded"
          ]}
          claimsRight={[
            "House Sauces",
            "Crispy Wings",
            "Golden Fries"
          ]}
          badge="Always Fresh"
          stickers={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fried-chicken-with-fried-potatoes-celebration_140725-113376.jpg",
              imageAlt: "Fried chicken with fried potatoes for celebration"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fried-chicken-wings-fish-sauce_1150-38140.jpg",
              imageAlt: "Fried chicken wings in fish Sauce"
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
          description="Crunch delivers fresh, golden fried chicken crafted with secret spices and bold marinades. Visit our restaurant today for a memorable dining experience."
          facts={[
            "Fresh daily",
            "10k+ served",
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

      <div id="testimonial-bubble-carousel" data-webild-section="TestimonialBubbleCarousel" data-webild-section-id="TestimonialBubbleCarousel-1" data-section="testimonial-bubble-carousel">
        <TestimonialBubbleCarousel
          label="Customer Reviews"
          title="Loved by Diners"
          ariaLabel="Customer testimonials carousel"
          items={[
            {
              quote: "The crispiest fried chicken drumsticks in town. Fresh, hot, and packed with flavor every time.",
              name: "Holly Brooks",
              source: "Google"
            },
            {
              quote: "Crunch is our absolute go-to spot for tender chicken strips and signature house sauce.",
              name: "Ryan Kelly",
              source: "Tripadvisor"
            },
            {
              quote: "Golden crust, juicy inside, and served fast. The best dining experience for chicken lovers!",
              name: "Abigail Hayes",
              source: "Google"
            },
            {
              quote: "Consistently fresh and perfectly seasoned. You can really taste the quality in every single bite.",
              name: "Caleb Hughes",
              source: "Instagram"
            },
            {
              quote: "Incredible fried chicken baskets with unbeatable crunch. My family loves visiting in person!",
              name: "Jacob Shaw",
              source: "Google"
            }
          ]}
        />
      </div>

      <div id="metrics-wave-counters" data-webild-section="MetricsWaveCounters" data-webild-section-id="MetricsWaveCounters-1" data-section="metrics-wave-counters">
        <MetricsWaveCounters
          label="Our Impact"
          title="Serving Smiles Daily"
          items={[
            {
              value: 10,
              suffix: "k+",
              label: "Happy Customers"
            },
            {
              value: 100,
              suffix: "%",
              label: "Fresh Ingredients"
            },
            {
              value: 5,
              suffix: "+",
              label: "Years of Crunch"
            }
          ]}
          edges="top"
          topColor="var(--background)"
        />
      </div>

      <div id="faq-pop-rows" data-webild-section="FaqPopRows" data-webild-section-id="FaqPopRows-1" data-section="faq-pop-rows">
        <FaqPopRows
          label="FAQ"
          title="Got Questions?"
          items={[
            {
              question: "Where is Crunch located?",
              answer: "We are located at 123 Chicken Lane in downtown. Stop by anytime for hot, fresh crispy fried chicken cooked to perfection."
            },
            {
              question: "Do I need to make a reservation?",
              answer: "No reservations are needed. Walk-ins are always welcome for dining in our restaurant."
            },
            {
              question: "What are your daily opening hours?",
              answer: "We are open every day from 11:00 AM to 10:00 PM for lunch and dinner."
            },
            {
              question: "Is your chicken cooked fresh to order?",
              answer: "Yes, every batch is seasoned, hand-breaded, and fried fresh so every piece arrives hot and crispy."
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
