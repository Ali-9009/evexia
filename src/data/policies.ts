// Import the appropriate array as "sections" in each LegalPage route.
type PolicySection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export const privacySections: PolicySection[] = [
  {
    title: "Information EVEXIA collects",
    paragraphs: [
      "This policy covers how EVEXIA handles personal information when you browse the catalog, place an order, look up a Certificate of Analysis (COA), or contact our team.",
      "The details you share depend on which services you use.",
    ],
    items: [
      "When you create an account or check out, you may provide your name, email address, billing address, and shipping address.",
      "Your order record may include the compound, amount per vial, quantity, payment status, and shipment tracking details.",
      "When you contact support, we may receive messages, batch numbers, photos of labels or packaging, and requests for laboratory reports.",
    ],
  },
  {
    title: "How we use your information",
    paragraphs: [
      "We use your details to manage your account, process payments, prepare shipments, and send order updates. These records also help us investigate delivery problems, detect fraud, and protect the website.",
      "For a batch report request, we may use the product name and batch number to locate the relevant COA. If you send a photo of a vial label, keep the batch number visible and cover any unrelated personal details.",
    ],
  },
  {
    title: "Browser settings and email preferences",
    paragraphs: [
      "EVEXIA saves your researcher confirmation in your browser’s local storage. If you clear site data or switch browsers, you may see the confirmation again.",
      "We may collect your IP address, browser and device details, referring pages, and activity on the site. Cookies and analytics tools help us remember preferences, operate site features, and understand how visitors use the catalog. You can manage cookies and storage in your browser settings. Some features may stop working if you block them.",
      "If you subscribe to our newsletter, we use your email address to send research updates and offers. Contact us to stop promotional emails. You may still receive messages about orders and support requests.",
    ],
  },
  {
    title: "Who receives your information",
    paragraphs: [
      "EVEXIA does not sell personal information. We share relevant details with providers that process payments, fulfill orders, deliver packages, host the site, or maintain our systems. For example, we provide your shipping address to the carrier responsible for delivery.",
      "We may also disclose information when the law requires it. We use administrative and technical safeguards to protect personal information, though no online service can guarantee complete security.",
    ],
  },
  {
    title: "Retention and your privacy choices",
    paragraphs: [
      "We retain personal information for as long as reasonably necessary to fulfill orders, answer batch and shipping questions, maintain business records, meet legal obligations, and resolve disputes.",
      "Depending on where you live, you may have the right to access, correct, or delete certain information or restrict how we use it. To submit a request, use the Contact page and identify the relevant account or order. Never include your password or full payment card number.",
      "When we revise this policy, we publish the changes here and update the date on this page.",
    ],
  },
];

export const returnsSections: PolicySection[] = [
  {
    title: "Why research peptide sales are final",
    paragraphs: [
      "EVEXIA cannot verify how a vial was handled or stored after it left our custody. We therefore do not accept returns of research peptides, even if the vials are unopened. Sales are final, and refunds are generally unavailable except where required by law.",
      "Before ordering, check the compound, amount per vial, and vial count. If your shipment arrives damaged, incomplete, or different from your order, follow the instructions below. Your legal rights remain unaffected.",
    ],
  },
  {
    title: "Damaged vials or seals",
    paragraphs: [
      "Do not use a vial that arrives cracked, broken, leaking, or with a visibly damaged seal. Report the damage through our Contact page within 48 hours of delivery. Share the following details where safe to do so.",
    ],
    items: [
      "Your order number and the date the package arrived.",
      "The product name, labeled amount per vial, and number of affected vials.",
      "Clear photos of the packaging and damage, including the batch number if readable. Do not handle broken glass to take a photo.",
    ],
  },
  {
    title: "Missing or incorrect items",
    paragraphs: [
      "Compare the vial labels and quantities with your order confirmation. If an item is missing or the compound, amount per vial, or quantity differs, contact EVEXIA within 48 hours of delivery.",
      "Include your order number and explain what you expected and what arrived. A photo of the label or packing slip can help us check the shipment. Set aside any unexpected or incorrectly labeled vial while we review the issue.",
    ],
  },
  {
    title: "Packages you cannot locate",
    paragraphs: [
      "If a package appears lost, send us your order number and tracking number. We will check with the carrier and arrange a replacement once the carrier confirms the loss.",
      "If tracking says delivered but you cannot find your package, contact us for help. A delivery scan alone does not automatically qualify the order for replacement.",
    ],
  },
  {
    title: "Replacements and batch report questions",
    paragraphs: [
      "We compare the details you send with our order records and any relevant carrier information. Once we confirm transit damage or a packing error, we send replacement vials, the correct product, or any missing items at no additional cost.",
      "If the batch number on a vial differs from the number on its Certificate of Analysis, send us a photo of the label and the report reference so we can check the documentation.",
    ],
  },
];

export const shippingSections: PolicySection[] = [
  {
    title: "Where we ship",
    paragraphs: [
      "EVEXIA ships research peptides to domestic addresses within the United States. Check the recipient’s name, street address, and ZIP code before placing your order. Include any suite, building, or laboratory receiving details the carrier will need.",
    ],
  },
  {
    title: "When your order ships",
    paragraphs: [
      "We generally prepare and dispatch orders within 1–2 business days after payment confirmation. For orders placed on weekends or public holidays, processing typically begins on the next business day.",
      "Processing ends when the carrier receives your package. Delivery time is additional and depends on the carrier. Product availability and order volume can affect dispatch. If we cannot meet a promised shipping date, we will offer the options required by applicable law for accepting a delay or canceling for a refund.",
    ],
  },
  {
    title: "Standard shipping costs",
    paragraphs: [
      "We charge standard shipping once per order, regardless of how many vials you purchase. Review the shipping amount at checkout before submitting your order.",
    ],
    items: [
      "Orders of $200 or less ship for a flat rate of $9.95.",
      "Orders over $200 qualify for free standard shipping within the United States.",
    ],
  },
  {
    title: "Tracking and delivery estimates",
    paragraphs: [
      "After dispatch, use the carrier tracking details provided with your shipment, when available. If you need help finding an update, contact EVEXIA with your order number.",
      "Delivery dates are estimates. The destination, carrier schedule, weather, and holidays can affect when your package arrives.",
    ],
  },
  {
    title: "When your package arrives",
    paragraphs: [
      "Check the outer packaging and visible seals for damage. Compare the product names, amounts per vial, and number of vials with your order confirmation.",
      "Report damaged, incorrect, or missing items through our Contact page within 48 hours of delivery. For a delayed or lost shipment, include your order number and tracking details. Our Returns and Refunds Policy explains when we provide replacements.",
    ],
  },
];

export const termsSections: PolicySection[] = [
  {
    title: "Who may use EVEXIA",
    paragraphs: [
      "These terms apply to the EVEXIA website and purchases made through it. By accessing the site or placing an order, you agree to these terms and confirm that you are at least 21 years old and a qualified researcher purchasing exclusively for legitimate laboratory or in vitro research.",
      "EVEXIA peptides are for research use only. We prohibit personal use, consumption by humans or animals, administration to humans or animals, and all clinical, diagnostic, medical, therapeutic, or veterinary applications.",
      "You are responsible for following applicable laws and your laboratory’s requirements for receiving, handling, storing, and disposing of research materials.",
    ],
  },
  {
    title: "Reading vial labels and batch reports",
    paragraphs: [
      "Product listings identify the compound and available vial options. The milligram value describes the labeled amount of material in each vial. It does not indicate a dose.",
      "A Certificate of Analysis (COA) applies only to the batch named in the report. Compare the product name and batch number with your vial label. If either detail differs or you cannot find the matching report, contact us before relying on it.",
      "Descriptions, photographs, and analytical reports serve as research references. They provide no medical advice and do not establish suitability for human or animal use.",
    ],
  },
  {
    title: "Prices, payment, and order acceptance",
    paragraphs: [
      "Before submitting an order, review the compound, amount per vial, quantity, and delivery details. Prices are in US dollars unless stated otherwise. Checkout shows applicable discounts, taxes, and shipping charges.",
      "An order confirmation means we received your order. Fulfillment depends on availability and acceptance. Subject to applicable law, EVEXIA may decline or cancel an order because of stock shortages, pricing errors, suspected unauthorized activity, or a violation of these terms. Prices and promotions may change for future orders.",
    ],
  },
  {
    title: "Delivery and order issues",
    paragraphs: [
      "You are responsible for providing accurate billing and shipping details. Our Shipping Policy covers processing times, domestic rates, and tracking.",
      "Research peptide sales are generally final. Report damaged, incorrect, or missing vials within 48 hours of delivery so we can investigate. Our Returns and Refunds Policy describes the replacement process. You retain all rights and remedies required by applicable law.",
    ],
  },
  {
    title: "Your account and our website content",
    paragraphs: [
      "Keep your login details confidential. If you suspect someone has accessed your account without permission, notify us promptly. Our Privacy Policy explains how we handle account information, purchase records, and requests for batch documentation.",
      "EVEXIA or its licensors own the protected branding, product images, graphics, and written content on this site. Unless the law permits it, you need permission to copy, modify, distribute, or commercially exploit these materials.",
    ],
  },
  {
    title: "Research results and responsibility",
    paragraphs: [
      "Experimental results depend on the methods, conditions, and materials used. EVEXIA does not guarantee any particular research outcome.",
      "To the extent permitted by law, EVEXIA is not liable for losses caused by improper storage, mishandling, misuse, or unauthorized applications of research peptides. Nothing in these terms excludes or limits liability where the law prohibits it.",
    ],
  },
  {
    title: "Updates and contact information",
    paragraphs: [
      "We may update these terms when our products, services, or legal obligations change. We will post revisions here with an updated date. Changes apply in accordance with applicable law.",
      "Use the Contact page for questions about these terms, a product label, or a batch report. Include the product name and batch number when relevant.",
    ],
  },
];
