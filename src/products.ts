export type ProductId = "lumon" | "flora";

export interface Product {
  name: string;
  kind: string;
  headline: string;
  intro: string;
  description: string;
  feature: string;
  featureText: string;
  second: string;
  secondText: string;
  specs: [string, string][];
  kit: [string, string][];
  packaging: {
    headline: string;
    description: string;
    details: [string, string][];
    imageAlt: string;
    accessoryText: string;
  };
  other: string;
  otherLine: string;
  faq: [string, string][];
}

export const products: Record<ProductId, Product> = {
  lumon: {
    packaging: {
      headline: "Good energy.<br>Great first impression.",
      description: "A simple cardboard box. A considered arrival. A sturdy shipping carton sized around Lumon’s packed aluminium body, ready for the journey to your door.",
      details: [["Sized around Lumon", "A tall carton accommodates the generator with its solar array retracted inside the body."], ["Protection where it counts", "The packaging concept allows for internal cushioning around the aluminium enclosure, handles and display."], ["Simply packed", "A straightforward cardboard exterior keeps the presentation clean and the focus on what’s inside."]],
      imageAlt: "Closed kraft cardboard shipping box with SUNLABS Lumon branding",
      accessoryText: "A neatly coiled USB-C cable and compact wall charger, considered as companion accessories for the Lumon kit. Final charging compatibility and inclusion are to be confirmed."
    },
    name: "Lumon", kind: "Portable solar generator", headline: "Take the<br>sun with you.", intro: "A little independence.<br>A lot of possibility.", description: "Off the grid. Still connected. A self-contained solar array and battery, designed to bring your everyday essentials a little further outside.", feature: "Open up.<br>Power down nowhere.", featureText: "A 60 cm circular solar array rises on a short mast. Set up at camp, find your patch of sun, and let the day do its thing. When it’s time to leave, the array stows inside the body.", second: "Hardworking.<br>Easy to live with.", secondText: "Brushed aluminium. Handles on both sides. A front-facing charge display. Every part has a purpose, right down to the USB-C output for your everyday devices.", specs: [["Body", "35 × 35 × 50 cm"], ["Solar array", "Ø 60 cm · retractable"], ["USB-C output", "140 W"], ["Enclosure", "Brushed aluminium"], ["Charge display", "Front-mounted"], ["Battery capacity", "To be confirmed"]], kit: [["Lumon generator", "1 unit"], ["Integrated retractable solar array", "Included"], ["USB-C charging cable", "Proposed"], ["Protective transport sleeve", "Proposed"], ["Quick-start field guide", "Proposed"]], other: "Flora", otherLine: "Your own patch of shade.", faq: [["How does the solar array pack away?", "The round array retracts into the generator body. The product dimensions shown are 35 × 35 × 50 cm; final production tolerances remain to be confirmed."], ["What can I charge?", "The reference specifies a 140 W USB-C output. Device compatibility, usable battery capacity and runtime will need to be confirmed before ordering."], ["Can I order one today?", "The original site advertises Kickstarter preorders from $300 CAD. This recreated showcase does not take orders or payments; final campaign availability and package contents are not verified."]]
  },
  flora: {
    packaging: {
      headline: "Big shade.<br>Simply boxed.",
      description: "A long cardboard shipping carton, designed around Flora’s folded form. A simple exterior brings the canopy, telescoping pole and weighted base together for the trip to your outdoor space.",
      details: [["Made for the folded form", "An elongated carton makes room for the nested canopy and retracted telescoping pole."], ["Space for the base", "The packing layout would keep the weighted battery base separate from the canopy’s solar surfaces."], ["A considered first setup", "The proposed kit brings the main components and setup guide together in one shipment."]],
      imageAlt: "Closed elongated kraft cardboard shipping box with SUNLABS Flora branding",
      accessoryText: "A clean, compact charger-and-cable concept to accompany Flora’s solar-powered setup. Final charging compatibility and inclusion are to be confirmed."
    },
    name: "Flora", kind: "Solar umbrella", headline: "Made for<br>sun days.", intro: "Stay in the shade.<br>Keep the good energy.", description: "A place to slow down, with power close by. Flora combines a generous solar canopy with a battery tucked into its weighted base. Settle in. Stay a little longer.", feature: "More shade.<br>Less to carry.", featureText: "Eight sliding shells, with three segments each, unfold into a 2.2 metre canopy. A three-stage metal pole telescopes from 2.4 metres to 1.1 metres when it’s time to pack up.", second: "Sun above.<br>Power below.", secondText: "The battery lives in the weighted base. USB-C and AC outlets sit behind a sealed flap, keeping the connection point tucked away while you enjoy the outdoors.", specs: [["Open canopy", "Ø 2.2 m"], ["Extended height", "2.4 m"], ["Packed height", "1.1 m"], ["Canopy construction", "8 shells · 3 segments each"], ["Outlets", "USB-C + AC · sealed IP67"], ["Battery capacity", "To be confirmed"]], kit: [["Flora solar canopy", "1 unit"], ["Three-stage telescoping pole", "Included"], ["Weighted battery base", "Included"], ["Canopy transport wrap", "Proposed"], ["Setup & care guide", "Proposed"]], other: "Lumon", otherLine: "Power for the way out there.", faq: [["How small does Flora pack?", "The three-stage pole telescopes from 2.4 metres to 1.1 metres. The canopy uses eight sliding shells with three segments each. Packed width and total weight are not yet specified."], ["Is Flora weatherproof?", "The reference describes IP67 sealed outlets behind a flap. A complete-product weather rating and wind limits have not been supplied; these require confirmation before outdoor use."], ["What comes with my Flora?", "The canopy, pole and weighted battery base form the reference design. The wrap and guide shown here are proposed package additions. Final retail contents, pricing and availability require confirmation."]]
  }
};
