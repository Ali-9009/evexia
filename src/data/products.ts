// =====================================
// EVEXIA PRODUCT DATA
// =====================================

// Temporary development prices and stock for UI testing.
// Replace with verified values before production.

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
  inStock?: boolean;
  stock?: number | null;
  image?: string;
  images?: string[];
  strength?: string;
  size?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category?: string;
  description?: string;
  image?: string;
  badge?: string | null;
  variants: ProductVariant[];
  defaultVariant?: number;
  price?: number;
  compareAt?: number;
  active?: boolean;
  gallery?: string[];
  coa?: string;
  certificates?: ProductCertificate[];
  specifications?: Record<string, string>;
  storage?: string;
  batch?: string;
  lot?: string;
  laboratory?: string;
  method?: string;
}

export interface ProductCertificate {
  id?: string | number;
  lot?: string;
  date?: string;
  purity?: string | number;
  laboratory?: string;
  url?: string;
  href?: string;
}

// =====================================
// PRODUCT IMAGE DIRECTORY
// =====================================

const PRODUCT_IMAGE_PATH = "/new-products";

// =====================================
// VARIANT HELPER
// =====================================

type VariantInput = [
  dosage: string,
  filename: string,
  price: number,
  compareAt: number,
  alternateImages?: string[],
];

const createVariants = (
  slug: string,
  variants: VariantInput[]
): ProductVariant[] =>
  variants.map(
    ([dosage, filename, price, compareAt, alternateImages = []]) => ({
      id: `${slug}-${dosage.toLowerCase().replace(/\s+/g, "")}`,
      label: dosage,
      strength: dosage,
      price,
      compareAt,
      inStock: true,
      image: `${PRODUCT_IMAGE_PATH}/${filename}`,

      ...(alternateImages.length
        ? {
            images: [filename, ...alternateImages].map(
              (name) => `${PRODUCT_IMAGE_PATH}/${name}`
            ),
          }
        : {}),
    })
  );

// =====================================
// EVEXIA PRODUCTS
// =====================================

const productData: Product[] = [
  // BPC-157
  {
    id: "1",
    slug: "bpc-157",
    name: "BPC-157",
    category: "Research Peptides",
    image: `${PRODUCT_IMAGE_PATH}/BPC-157-10mg.webp`,
    badge: null,
    variants: createVariants("bpc-157", [
      ["10mg", "BPC-157-10mg.webp", 45, 45],
    ]),
    defaultVariant: 0,
    active: true,
  },

  // IPAMORELIN
  {
    id: "2",
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "Research Peptides",
    image: `${PRODUCT_IMAGE_PATH}/Ipamorelin-10mg.webp`,
    badge: null,
    variants: createVariants("ipamorelin", [
      ["10mg", "Ipamorelin-10mg.webp", 45, 45],
    ]),
    defaultVariant: 0,
    active: true,
  },

  // TB-500
  {
    id: "3",
    slug: "tb-500",
    name: "TB-500",
    category: "Research Peptides",
    image: `${PRODUCT_IMAGE_PATH}/TB-500-10mg.webp`,
    badge: null,
    variants: createVariants("tb-500", [["10mg", "TB-500-10mg.webp", 45, 45]]),
    defaultVariant: 0,
    active: true,
  },

  // TESAMORELIN
  {
    id: "4",
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "Research Peptides",
    image: `${PRODUCT_IMAGE_PATH}/Tesamorelin-10mg.webp`,
    badge: null,
    variants: createVariants("tesamorelin", [
      ["10mg", "Tesamorelin-10mg.webp", 45, 45],
    ]),
    defaultVariant: 0,
    active: true,
  },
];

// =====================================
// PRODUCT DISPLAY ORDER
// =====================================

const productOrder = ["bpc-157", "ipamorelin", "tb-500", "tesamorelin"];

export const products: Product[] = [...productData].sort((a, b) => {
  const aIndex = productOrder.indexOf(a.slug);
  const bIndex = productOrder.indexOf(b.slug);

  return (
    (aIndex === -1 ? Infinity : aIndex) - (bIndex === -1 ? Infinity : bIndex)
  );
});

// =====================================
// PRODUCT HELPERS
// =====================================

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = () =>
  products.filter((product) => product.badge === "Featured");
