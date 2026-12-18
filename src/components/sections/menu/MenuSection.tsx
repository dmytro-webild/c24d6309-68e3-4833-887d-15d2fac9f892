import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import Media from "@/components/kit/Media";
import {
  Utensils,
  Flame,
  Wine,
  Sparkles,
  Info,
  Clock,
  MapPin,
  Phone,
  Maximize2,
  X,
  Languages,
  Check
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Language = "en" | "de";

interface MenuSectionProps {
  label?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
}

// Menu Flyers attached by user
const MENU_FLYERS = [
  {
    title: { en: "Chicken Specialties Showcase", de: "Hähnchen Spezialitäten" },
    src: "https://storage.googleapis.com/webild/users/user_3NbdaqMhbM19xUCCRTfziyXrU2z/uploaded-1797521040145-i3ri48ze.png",
    alt: "Crunch House Original, Sweet Chili, Cheddar Cheese, Bourbon BBQ menu"
  },
  {
    title: { en: "Full Chicken, Sides & Sauces Menu", de: "Vollständige Speisekarte: Hähnchen, Beilagen & Saucen" },
    src: "https://storage.googleapis.com/webild/users/user_3NbdaqMhbM19xUCCRTfziyXrU2z/uploaded-1797521040147-h8yhwhha.png",
    alt: "Crunch House full menu table with Wings, Tenders, Bites, Mix, Sides and Dips"
  },
  {
    title: { en: "Drinks, Beers & Soju Menu", de: "Getränke, Bier & Soju Karte" },
    src: "https://storage.googleapis.com/webild/users/user_3NbdaqMhbM19xUCCRTfziyXrU2z/uploaded-1797521040148-xchu7sn1.png",
    alt: "Crunch House Softdrinks, Granini Limo, Bayreuther Beers and Soju Menu"
  },
  {
    title: { en: "Opening Hours & Fresh Chicken", de: "Öffnungszeiten & Frisches Hähnchen" },
    src: "https://storage.googleapis.com/webild/users/user_3NbdaqMhbM19xUCCRTfziyXrU2z/uploaded-1797521040149-9usye34z.png",
    alt: "Crunch House Opening Hours and Fresh Fried Chicken banner"
  }
];

export default function MenuSection({
  label = "Crispy & Fresh",
  title = "Crunch House Speisekarte",
  ariaLabel = "Crunch House Speisekarte / Menu",
  className
}: MenuSectionProps) {
  const [lang, setLang] = useState<Language>("en");
  const [activeTab, setActiveTab] = useState<"chicken" | "sides" | "sauces" | "drinks" | "flyers">("chicken");
  const [activeFlyerIndex, setActiveFlyerIndex] = useState<number | null>(null);

  const t = {
    en: {
      toggleLang: "Deutsch 🇩🇪",
      tabs: {
        chicken: "Chicken",
        sides: "Sides",
        sauces: "Sauces & Dips",
        drinks: "Drinks",
        flyers: "Original Menu Flyers"
      },
      flavorsTitle: "Signature Sauces & Flavors",
      flavorsDesc: "Choose your chicken plain, tossed in one of our signature sauces, or Half & Half!",
      plain: "Plain",
      inSauce: "In Sauce",
      halfHalf: "Half & Half",
      pcs: "pcs",
      stk: "pcs",
      sizeSmall: "Small",
      sizeMedium: "Medium",
      sizeLarge: "Large",
      chickenCategories: [
        {
          id: "wings",
          name: "Crispy Wings",
          nameDe: "Knusprige Wings",
          desc: "Juicy, crispy bone-in chicken wings tossed in your choice of signature sauce or served plain.",
          img: "https://img.b2bpic.net/free-photo/top-view-tasty-chicken-wings-with-greens-tomatoes-light-background-fries-burger-food-meal-lunch-meat-dinner_140725-156978.jpg?_wi=1",
          options: [
            { size: "Small (6 pcs)", plain: "€7.50", inSauce: "€8.50", halfHalf: "€9.50" },
            { size: "Medium (12 pcs)", plain: "€14.50", inSauce: "€16.00", halfHalf: "€17.50" },
            { size: "Large (24 pcs)", plain: "€28.00", inSauce: "€30.00", halfHalf: "€32.00" }
          ]
        },
        {
          id: "tenders",
          name: "Golden Tenders",
          nameDe: "Golden Tenders",
          desc: "100% fresh chicken breast tenders, hand-breaded and fried to golden perfection.",
          img: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-tenders_123827-36381.jpg",
          options: [
            { size: "Small (6 pcs)", plain: "€8.50", inSauce: "€9.50", halfHalf: "€10.50" },
            { size: "Medium (10 pcs)", plain: "€16.50", inSauce: "€18.00", halfHalf: "€19.50" },
            { size: "Large (20 pcs)", plain: "€32.00", inSauce: "€34.00", halfHalf: "€36.00" }
          ]
        },
        {
          id: "bites",
          name: "Crunch Bites",
          nameDe: "Crunch Bites",
          desc: "Bite-sized tender boneless chicken morsels packed with intense crunch and flavor.",
          img: "https://img.b2bpic.net/free-photo/high-angle-bowl-with-delicious-boneless-chicken_23-2149972958.jpg",
          options: [
            { size: "Small (6 pcs)", plain: "€7.50", inSauce: "€8.50", halfHalf: "€9.50" },
            { size: "Medium (10 pcs)", plain: "€14.50", inSauce: "€16.00", halfHalf: "€17.50" },
            { size: "Large (20 pcs)", plain: "€28.00", inSauce: "€30.00", halfHalf: "€32.00" }
          ]
        },
        {
          id: "mix",
          name: "Mix Box",
          nameDe: "Gemischte Box",
          desc: "The best of everything! A mix of crispy wings and tenders for ultimate variety.",
          img: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-drumsticks-chicken-menu-view_140725-56867.jpg?_wi=1",
          options: [
            { size: "Small (8 pcs)", plain: "€11.50", inSauce: "€12.50", halfHalf: "€13.50" },
            { size: "Medium (16 pcs)", plain: "€22.00", inSauce: "€23.50", halfHalf: "€25.00" },
            { size: "Large (32 pcs)", plain: "€42.00", inSauce: "€44.00", halfHalf: "€46.00" }
          ]
        }
      ],
      flavors: [
        { name: "Original", desc: "Classic hand-breaded golden crunch with secret herbs & spices", tag: "Classic" },
        { name: "Sweet Chili", desc: "Sweet & tangy mild chili glaze for a rich sticky coating", tag: "Popular" },
        { name: "Cheddar Cheese", desc: "Smothered in warm, silky, decadent melted cheddar cheese", tag: "Cheesy" },
        { name: "Bourbon BBQ", desc: "Rich, deep smoky bourbon barbecue sauce", tag: "Smoky" },
        { name: "Hot Chili", desc: "Fiery hot chili kick for spice enthusiasts", tag: "Spicy 🔥" }
      ],
      sides: [
        { name: "French Fries", nameDe: "Pommes Frites", desc: "Crispy golden potato fries lightly salted.", prices: [{ label: "Small", price: "€2.00" }, { label: "Large", price: "€3.50" }] },
        { name: "Onion Rings", nameDe: "Zwiebelringe", desc: "Crispy battered golden onion rings.", prices: [{ label: "Large", price: "€5.50" }] },
        { name: "Mozzarella Sticks", nameDe: "Mozzarella Sticks", desc: "Gooey melted mozzarella cheese inside a crispy golden crust.", prices: [{ label: "5 pcs", price: "€4.50" }, { label: "10 pcs", price: "€8.00" }, { label: "20 pcs", price: "€15.00" }] },
        { name: "Mixed Salad", nameDe: "Gemischter Salat", desc: "Fresh garden greens, cherry tomatoes, and light house dressing.", prices: [{ label: "Small", price: "€5.50" }, { label: "Large", price: "€8.00" }] },
        { name: "Coleslaw", nameDe: "Krautsalat", desc: "Creamy homemade cabbage and carrot slaw.", prices: [{ label: "Portion", price: "€4.00" }] }
      ],
      sauces: [
        { name: "Sweet Chili", category: "Signature Sauces", prices: "Small €1.50 | Medium €2.50 | Large €4.00" },
        { name: "Hot Chili", category: "Signature Sauces", prices: "Small €1.50 | Medium €2.50 | Large €4.00" },
        { name: "Bourbon BBQ", category: "Signature Sauces", prices: "Small €1.50 | Medium €2.50 | Large €4.00" },
        { name: "Cheddar Cheese", category: "Signature Sauces", prices: "Small €1.50 | Medium €2.50 | Large €4.00" },
        { name: "House Ranch", category: "Signature Sauces", prices: "Small €1.50 | Medium €2.50 | Large €4.00" },
        { name: "Mayo", category: "Classic Dips", prices: "Small €0.50 | Medium €1.00 | Large €1.50" },
        { name: "Ketchup", category: "Classic Dips", prices: "Small €0.50 | Medium €1.00 | Large €1.50" },
        { name: "Marinara", category: "Classic Dips", prices: "Small €0.50 | Medium €1.00 | Large €1.50" }
      ],
      drinks: {
        soft: {
          title: "Softdrinks (0.5L - €4.00)",
          items: ["Coca Cola", "Coca Cola Zero", "Fanta", "Sprite", "Mezzo Mix"]
        },
        juice: {
          title: "Juice / Saft (0.5L - €4.50)",
          items: ["Mango", "Orange", "Lychee"]
        },
        granini: {
          title: "Granini Iced Tea / Limo (0.33L - €3.50)",
          items: [
            "Eistee Pfirsich (Iced Tea Peach)",
            "Eistee Zitrone (Iced Tea Lemon)",
            "Die Limo Pink Grapefruit-Cranberry",
            "Die Limo Limette-Zitrone (Lime-Lemon)"
          ]
        },
        water: {
          title: "Wasser / Water (0.5L - €3.50)",
          items: ["Still (Still Water)", "Spritzig (Sparkling Water)"]
        },
        beer: {
          title: "Bottled Beer / Flaschenbier (0.5L: €4.00 | 1.0L: €7.50 | 2.0L: €14.50)",
          items: ["Bayreuther Pils", "Bayreuther Hells 0.0% (Non-Alcoholic)", "Bayreuther Dunkel", "Bayreuther Radler"]
        },
        draught: {
          title: "Draught Beer / Fassbier (0.5L: €4.00 | 1.0L: €7.50 | 2.0L: €14.50)",
          items: ["Bayreuther Helles", "Maisels Hefeweizen", "Cola-Weizen"]
        },
        soju: {
          title: "Soju (350ml - €11.00)",
          items: ["Grape", "Peach", "Strawberry", "Lychee"]
        }
      },
      infoBox: {
        title: "Visit Crunch House in Grafenwöhr",
        addressLabel: "Address",
        address: "Alte Amberger Straße 21, 92655 Grafenwöhr",
        phoneLabel: "Phone / Order",
        phone: "+49 152 59469524",
        hoursLabel: "Opening Hours",
        monFri: "Mon, Wed, Thu, Fri: 11:30 – 13:30 & 17:00 – 22:00",
        tue: "Tuesday: CLOSED",
        satSun: "Sat – Sun: 12:00 – 14:30 & 17:00 – 22:00"
      },
      flyerNote: "Click any flyer card below to inspect full original menu artwork in high definition."
    },
    de: {
      toggleLang: "English 🇬🇧",
      tabs: {
        chicken: "Hähnchen",
        sides: "Beilagen",
        sauces: "Saucen & Dips",
        drinks: "Getränke",
        flyers: "Original Speisekarte"
      },
      flavorsTitle: "Unsere Saucen & Geschmacksrichtungen",
      flavorsDesc: "Wähle dein Hähnchen pur, in einer unserer Spezial-Saucen oder Half & Half!",
      plain: "Pur (Plain)",
      inSauce: "In Sauce",
      halfHalf: "Half & Half",
      pcs: "Stk",
      stk: "Stk",
      sizeSmall: "Klein",
      sizeMedium: "Mittel",
      sizeLarge: "Groß",
      chickenCategories: [
        {
          id: "wings",
          name: "Knusprige Wings",
          nameDe: "Knusprige Wings",
          desc: "Saftige, knusprige Hähnchenflügel mit Knochen, serviert pur oder in deiner Lieblingssauce.",
          img: "https://img.b2bpic.net/free-photo/top-view-tasty-chicken-wings-with-greens-tomatoes-light-background-fries-burger-food-meal-lunch-meat-dinner_140725-156978.jpg?_wi=1",
          options: [
            { size: "Klein (6 Stk)", plain: "€7.50", inSauce: "€8.50", halfHalf: "€9.50" },
            { size: "Mittel (12 Stk)", plain: "€14.50", inSauce: "€16.00", halfHalf: "€17.50" },
            { size: "Groß (24 Stk)", plain: "€28.00", inSauce: "€30.00", halfHalf: "€32.00" }
          ]
        },
        {
          id: "tenders",
          name: "Golden Tenders",
          nameDe: "Golden Tenders",
          desc: "100% frisches Hähnchenbrustfilet, frisch paniert und goldbraun frittiert.",
          img: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-tenders_123827-36381.jpg",
          options: [
            { size: "Klein (6 Stk)", plain: "€8.50", inSauce: "€9.50", halfHalf: "€10.50" },
            { size: "Mittel (10 Stk)", plain: "€16.50", inSauce: "€18.00", halfHalf: "€19.50" },
            { size: "Groß (20 Stk)", plain: "€32.00", inSauce: "€34.00", halfHalf: "€36.00" }
          ]
        },
        {
          id: "bites",
          name: "Crunch Bites",
          nameDe: "Crunch Bites",
          desc: "Mundgerechte knochenlose Hähnchenhappen mit maximaler Knusprigkeit.",
          img: "https://img.b2bpic.net/free-photo/high-angle-bowl-with-delicious-boneless-chicken_23-2149972958.jpg",
          options: [
            { size: "Klein (6 Stk)", plain: "€7.50", inSauce: "€8.50", halfHalf: "€9.50" },
            { size: "Mittel (10 Stk)", plain: "€14.50", inSauce: "€16.00", halfHalf: "€17.50" },
            { size: "Groß (20 Stk)", plain: "€28.00", inSauce: "€30.00", halfHalf: "€32.00" }
          ]
        },
        {
          id: "mix",
          name: "Gemischte Box (Mix Box)",
          nameDe: "Gemischte Box",
          desc: "Das Beste von allem! Eine Kombination aus knusprigen Wings und Tenders.",
          img: "https://img.b2bpic.net/free-photo/crispy-fried-chicken-drumsticks-chicken-menu-view_140725-56867.jpg?_wi=1",
          options: [
            { size: "Klein (8 Stk)", plain: "€11.50", inSauce: "€12.50", halfHalf: "€13.50" },
            { size: "Mittel (16 Stk)", plain: "€22.00", inSauce: "€23.50", halfHalf: "€25.00" },
            { size: "Groß (32 Stk)", plain: "€42.00", inSauce: "€44.00", halfHalf: "€46.00" }
          ]
        }
      ],
      flavors: [
        { name: "Original", desc: "Klassisch handpaniert mit geheimer Kräutermischung", tag: "Klassiker" },
        { name: "Sweet Chili", desc: "Süß-scharfe, fruchtige Chili-Glasur", tag: "Beliebt" },
        { name: "Cheddar Cheese", desc: "Übergossen mit warmer, cremiger Cheddar-Käsesauce", tag: "Käse" },
        { name: "Bourbon BBQ", desc: "Rauchige, dunkle Bourbon-Barbecuesauce", tag: "Rauchig" },
        { name: "Hot Chili", desc: "Feuriger Chili-Kick für Schärfeliebhaber", tag: "Scharf 🔥" }
      ],
      sides: [
        { name: "Pommes Frites", nameDe: "Pommes Frites", desc: "Goldgelbe knusprige Kartoffelpommes.", prices: [{ label: "Klein", price: "€2.00" }, { label: "Groß", price: "€3.50" }] },
        { name: "Zwiebelringe", nameDe: "Zwiebelringe", desc: "Knusprig umhüllte goldene Zwiebelringe.", prices: [{ label: "Groß", price: "€5.50" }] },
        { name: "Mozzarella Sticks", nameDe: "Mozzarella Sticks", desc: "Cremiger Mozzarella in knuspriger Panade.", prices: [{ label: "5 Stk", price: "€4.50" }, { label: "10 Stk", price: "€8.00" }, { label: "20 Stk", price: "€15.00" }] },
        { name: "Gemischter Salat", nameDe: "Gemischter Salat", desc: "Frischer Blattsalat mit Kirschtomaten und Hausdressing.", prices: [{ label: "Klein", price: "€5.50" }, { label: "Groß", price: "€8.00" }] },
        { name: "Krautsalat (Coleslaw)", nameDe: "Krautsalat", desc: "Cremiger hausgemachter Krautsalat.", prices: [{ label: "Portion", price: "€4.00" }] }
      ],
      sauces: [
        { name: "Sweet Chili", category: "Spezial-Saucen", prices: "Klein €1.50 | Mittel €2.50 | Groß €4.00" },
        { name: "Hot Chili", category: "Spezial-Saucen", prices: "Klein €1.50 | Mittel €2.50 | Groß €4.00" },
        { name: "Bourbon BBQ", category: "Spezial-Saucen", prices: "Klein €1.50 | Mittel €2.50 | Groß €4.00" },
        { name: "Cheddar Cheese", category: "Spezial-Saucen", prices: "Klein €1.50 | Mittel €2.50 | Groß €4.00" },
        { name: "House Ranch", category: "Spezial-Saucen", prices: "Klein €1.50 | Mittel €2.50 | Groß €4.00" },
        { name: "Mayonnaise", category: "Klassik Dips", prices: "Klein €0.50 | Mittel €1.00 | Groß €1.50" },
        { name: "Ketchup", category: "Klassik Dips", prices: "Klein €0.50 | Mittel €1.00 | Groß €1.50" },
        { name: "Marinara", category: "Klassik Dips", prices: "Klein €0.50 | Mittel €1.00 | Groß €1.50" }
      ],
      drinks: {
        soft: {
          title: "Softdrinks (0,5L - €4,00)",
          items: ["Coca Cola", "Coca Cola Zero", "Fanta", "Sprite", "Mezzo Mix"]
        },
        juice: {
          title: "Säfte (0,5L - €4,50)",
          items: ["Mango", "Orange", "Lychee"]
        },
        granini: {
          title: "Granini Eistee & Limo (0,33L - €3,50)",
          items: [
            "Eistee Pfirsich",
            "Eistee Zitrone",
            "Die Limo Pink Grapefruit-Cranberry",
            "Die Limo Limette-Zitrone"
          ]
        },
        water: {
          title: "Wasser (0,5L - €3,50)",
          items: ["Still", "Spritzig"]
        },
        beer: {
          title: "Flaschenbier (0,5L: €4,00 | 1,0L: €7,50 | 2,0L: €14,50)",
          items: ["Bayreuther Pils", "Bayreuther Hells 0.0% (Alkoholfrei)", "Bayreuther Dunkel", "Bayreuther Radler"]
        },
        draught: {
          title: "Fassbier (0,5L: €4,00 | 1,0L: €7,50 | 2,0L: €14,50)",
          items: ["Bayreuther Helles", "Maisels Hefeweizen", "Cola-Weizen"]
        },
        soju: {
          title: "Soju (350ml - €11,00)",
          items: ["Grape (Traube)", "Peach (Pfirsich)", "Strawberry (Erdbeere)", "Lychee"]
        }
      },
      infoBox: {
        title: "Besuche Crunch House in Grafenwöhr",
        addressLabel: "Adresse",
        address: "Alte Amberger Straße 21, 92655 Grafenwöhr",
        phoneLabel: "Telefon / Bestellung",
        phone: "+49 152 59469524",
        hoursLabel: "Öffnungszeiten",
        monFri: "Mo, Mi, Do, Fr: 11:30 – 13:30 & 17:00 – 22:00",
        tue: "Dienstag: GESCHLOSSEN",
        satSun: "Sa – So: 12:00 – 14:30 & 17:00 – 22:00"
      },
      flyerNote: "Klicke auf eine Karte, um die originale Speisekarte in hoher Auflösung anzuzeigen."
    }
  };

  const currentT = t[lang];

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative isolate z-[2] bg-background text-foreground py-[var(--section-space)] overflow-x-clip", className)}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Language Switcher & Badge Header Row */}
        <div className="mb-4 flex flex-wrap items-center justify-between w-full gap-4">
          {label && (
            <PopWords
              text={label}
              tag="p"
              className="relative z-10 w-fit max-w-full -rotate-[6deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill]"
            />
          )}
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "de" : "en")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-button)] bg-accent text-background font-serif text-[length:var(--text-small)] tracking-wider uppercase font-bold transition-all duration-300 hover:scale-105 cursor-pointer shadow-[0_0_0_clamp(2px,0.25vw,3.5px)_var(--title-stroke-color,var(--card))]"
          >
            <Languages className="w-4 h-4" />
            <span>{currentT.toggleLang}</span>
          </button>
        </div>

        {/* Main Section Heading */}
        <PopWords
          text={title}
          tag="h2"
          size="var(--text-h1)"
          className="w-full text-balance text-center font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word] mb-8"
        />

        {/* Restaurant Contact & Hours Quick Banner */}
        <div className="w-full mb-10 kit-card p-6 md:p-8 rounded-[var(--radius-card)] shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,var(--card))] bg-card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
              <div>
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-accent leading-none mb-1">
                  {currentT.infoBox.addressLabel}
                </h4>
                <p className="font-sans text-[length:var(--text-body)] text-foreground/90">{currentT.infoBox.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
              <div>
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-accent leading-none mb-1">
                  {currentT.infoBox.phoneLabel}
                </h4>
                {currentT.infoBox.phone ? (
                  <a href={`tel:${currentT.infoBox.phone.replace(/\s+/g, "")}`} className="font-sans text-[length:var(--text-body)] text-foreground/90 hover:text-accent transition-colors">
                    {currentT.infoBox.phone}
                  </a>
                ) : (
                  <p className="font-sans text-[length:var(--text-body)] text-foreground/90">—</p>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6 text-accent shrink-0 mt-1" />
              <div>
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-accent leading-none mb-1">
                  {currentT.infoBox.hoursLabel}
                </h4>
                <p className="font-sans text-[length:var(--text-small)] text-foreground/90">{currentT.infoBox.monFri}</p>
                <p className="font-sans text-[length:var(--text-small)] text-destructive font-bold">{currentT.infoBox.tue}</p>
                <p className="font-sans text-[length:var(--text-small)] text-foreground/90">{currentT.infoBox.satSun}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 w-full">
          {[
            { id: "chicken", label: currentT.tabs.chicken, icon: Utensils },
            { id: "sides", label: currentT.tabs.sides, icon: Sparkles },
            { id: "sauces", label: currentT.tabs.sauces, icon: Flame },
            { id: "drinks", label: currentT.tabs.drinks, icon: Wine },
            { id: "flyers", label: currentT.tabs.flyers, icon: Info }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  "inline-flex items-center gap-2.5 px-6 py-3 rounded-[var(--radius-button)] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] tracking-wide uppercase transition-all duration-300 cursor-pointer",
                  active
                    ? "bg-accent text-background font-bold shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,var(--card))] scale-105"
                    : "bg-card text-foreground/80 shadow-[0_0_0_clamp(1.5px,0.15vw,2px)_color-mix(in_srgb,var(--foreground)_15%,transparent)] hover:text-foreground hover:scale-102"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB CONTENT */}

        {/* 1. CHICKEN TAB */}
        {activeTab === "chicken" && (
          <div className="w-full space-y-12">
            {/* Signature Sauces Bar */}
            <div className="kit-card p-6 md:p-8 rounded-[var(--radius-card)] bg-card shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,var(--card))]">
              <div className="text-center mb-6">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-accent uppercase tracking-wide leading-none mb-2">
                  {currentT.flavorsTitle}
                </h3>
                <p className="font-sans text-[length:var(--text-body-lg)] text-muted-foreground">{currentT.flavorsDesc}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {currentT.flavors.map((flavor, i) => (
                  <div key={i} className="p-4 rounded-[var(--radius-card)] bg-deep shadow-[0_0_0_clamp(2px,0.2vw,3px)_var(--title-stroke-color,var(--card))]">
                    <span className="inline-block px-2.5 py-0.5 rounded-[var(--radius-button)] bg-accent/20 text-accent font-[family-name:var(--font-heading)] text-sm font-bold uppercase mb-2">
                      {flavor.tag}
                    </span>
                    <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground uppercase leading-tight">{flavor.name}</h4>
                    <p className="font-sans text-[length:var(--text-small)] text-muted-foreground mt-1 leading-snug">{flavor.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chicken Categories Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {currentT.chickenCategories.map((cat) => (
                <div key={cat.id} className="kit-card p-6 rounded-[var(--radius-card)] flex flex-col justify-between shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))] bg-card">
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] mb-5 shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,var(--card))]">
                      <Media src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                      <h3 className="absolute bottom-3 left-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-accent uppercase drop-shadow-md leading-none">
                        {lang === "de" ? cat.nameDe : cat.name}
                      </h3>
                    </div>
                    <p className="font-sans text-[length:var(--text-body)] text-muted-foreground mb-6 leading-relaxed">{cat.desc}</p>
                  </div>

                  {/* Options Price Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border/40 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent uppercase">
                          <th className="py-2.5 px-2">Size / Portion</th>
                          <th className="py-2.5 px-2">{currentT.plain}</th>
                          <th className="py-2.5 px-2">{currentT.inSauce}</th>
                          <th className="py-2.5 px-2">{currentT.halfHalf}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/20 font-sans text-[length:var(--text-body)]">
                        {cat.options.map((opt, idx) => (
                          <tr key={idx} className="hover:bg-accent/5 transition-colors">
                            <td className="py-3 px-2 font-bold text-foreground uppercase">{opt.size}</td>
                            <td className="py-3 px-2 text-foreground/90 font-medium">{opt.plain}</td>
                            <td className="py-3 px-2 text-accent font-bold">{opt.inSauce}</td>
                            <td className="py-3 px-2 text-accent font-bold">{opt.halfHalf}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. SIDES TAB */}
        {activeTab === "sides" && (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentT.sides.map((side, i) => (
              <div key={i} className="kit-card p-6 rounded-[var(--radius-card)] flex flex-col justify-between shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))] bg-card">
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-accent uppercase mb-2 leading-none">
                    {lang === "de" ? side.nameDe : side.name}
                  </h3>
                  <p className="font-sans text-[length:var(--text-body)] text-muted-foreground mb-6">{side.desc}</p>
                </div>
                <div className="pt-4 border-t border-border/40 flex flex-wrap items-center justify-between gap-2">
                  {side.prices.map((p, pIdx) => (
                    <div key={pIdx} className="bg-deep px-4 py-2 rounded-[var(--radius-button)] shadow-[0_0_0_clamp(2px,0.2vw,3px)_var(--title-stroke-color,var(--card))] flex items-center gap-2">
                      <span className="font-sans text-[length:var(--text-small)] uppercase text-muted-foreground">{p.label}:</span>
                      <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent">{p.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. SAUCES & DIPS TAB */}
        {activeTab === "sauces" && (
          <div className="w-full space-y-8">
            <div className="kit-card p-6 md:p-8 rounded-[var(--radius-card)] shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))] bg-card">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-accent uppercase mb-6 text-center leading-none">
                {lang === "en" ? "Sauces & Extra Dips" : "Saucen & Extra Dips"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentT.sauces.map((sauce, i) => (
                  <div key={i} className="p-4 rounded-[var(--radius-card)] bg-deep shadow-[0_0_0_clamp(2px,0.2vw,3px)_var(--title-stroke-color,var(--card))] flex items-center justify-between gap-4">
                    <div>
                      <span className="font-[family-name:var(--font-heading)] text-sm text-accent uppercase tracking-wider">{sauce.category}</span>
                      <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground uppercase leading-tight">{sauce.name}</h4>
                    </div>
                    <div className="text-right font-sans font-bold text-accent text-[length:var(--text-body)]">
                      {sauce.prices}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. DRINKS TAB */}
        {activeTab === "drinks" && (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(currentT.drinks).map(([key, category]) => (
              <div key={key} className="kit-card p-6 rounded-[var(--radius-card)] shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))] bg-card">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent uppercase mb-4 pb-3 border-b border-border/40 leading-tight">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 font-sans text-[length:var(--text-body)] text-foreground/90">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* 5. ORIGINAL MENU FLYERS TAB */}
        {activeTab === "flyers" && (
          <div className="w-full space-y-6">
            <p className="text-center font-sans text-[length:var(--text-body-lg)] text-muted-foreground mb-6">
              {currentT.flyerNote}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MENU_FLYERS.map((flyer, index) => (
                <div
                  key={index}
                  onClick={() => setActiveFlyerIndex(index)}
                  className="group relative cursor-pointer overflow-hidden rounded-[var(--radius-card)] kit-card shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))] bg-card transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-black">
                    <img
                      src={flyer.src}
                      alt={flyer.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 bg-card border-t border-border/40 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-foreground group-hover:text-accent transition-colors leading-tight">
                      {flyer.title[lang]}
                    </span>
                    <Maximize2 className="w-5 h-5 text-accent shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Flyer Inspection */}
      <AnimatePresence>
        {activeFlyerIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFlyerIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[90vh] w-full overflow-hidden rounded-[var(--radius-card)] bg-card shadow-[0_0_0_clamp(4px,0.45vw,7px)_var(--title-stroke-color,var(--card))] p-3 flex flex-col"
            >
              <div className="flex items-center justify-between p-3 border-b border-border/40">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase text-accent leading-none">
                  {MENU_FLYERS[activeFlyerIndex].title[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveFlyerIndex(null)}
                  className="p-2 rounded-[var(--radius-button)] bg-deep hover:bg-accent hover:text-background text-foreground transition-colors cursor-pointer shadow-[0_0_0_clamp(2px,0.2vw,3px)_var(--title-stroke-color,var(--card))]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="overflow-auto p-2 flex justify-center items-center max-h-[78vh]">
                <img
                  src={MENU_FLYERS[activeFlyerIndex].src}
                  alt={MENU_FLYERS[activeFlyerIndex].alt}
                  className="max-h-[75vh] w-auto object-contain rounded-[var(--radius-image)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
