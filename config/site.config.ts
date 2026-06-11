import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://urbancookies.com.ar",
    defaultLocale: "es",
  },
  business: {
    name: "Urban Cookies",
    legalName: "Urban Cookies",
    logoText: "Urban Cookies",
    logo: "/logo.webp",
    phone: "+54 11 5020-6796",
    whatsapp: "5491150206796",
    email: "urbancookies.ok@gmail.com",
    address: "Tigre, Buenos Aires",
    mapUrl: "https://maps.google.com/?q=Tigre+Buenos+Aires",
    instagram: "urbancookies.ok",
    hours: {
      es: "Pedidos por WhatsApp · todos los días",
      en: "WhatsApp orders · every day",
    },
  },
  brand: {
    headingFont: "Baloo 2",
    bodyFont: "Nunito",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Cookies artesanales en Tigre",
      en: "Artisan cookies in Tigre",
    },
    title: {
      es: "Las cookies que se te derriten en la mano",
      en: "Cookies that melt right in your hand",
    },
    subtitle: {
      es: "Rellenas, gigantes y recién horneadas. Elegí tu favorita y te la mandamos a tu puerta en Tigre.",
      en: "Stuffed, oversized and freshly baked. Pick your favorite and we deliver to your door in Tigre.",
    },
    ctaText: {
      es: "Pedí las tuyas",
      en: "Order yours",
    },
    backgroundImage: "/hero.webp",
  },
  offerings: {
    kind: "products",
    title: {
      es: "Nuestras cookies",
      en: "Our cookies",
    },
    subtitle: {
      es: "Seis recetas que amasamos a mano, una más adictiva que la otra.",
      en: "Six handmade recipes, each one more addictive than the last.",
    },
    items: [
      {
        name: { es: "Pistacho Cream", en: "Pistachio Cream" },
        description: {
          es: "Masa suave con chips blancos y un corazón cremoso de pistacho. La más pedida.",
          en: "Soft dough with white chips and a creamy pistachio core. Our best-seller.",
        },
        price: "$4.800",
        image: "/productos/pistacho-cream.webp",
      },
      {
        name: { es: "Nutella Rocher", en: "Nutella Rocher" },
        description: {
          es: "Doble relleno de Nutella, avellanas y un Ferrero Rocher arriba. Pura tentación.",
          en: "Double Nutella filling, hazelnuts and a Ferrero Rocher on top. Pure temptation.",
        },
        price: "$4.500",
        image: "/productos/nutella-rocher.webp",
      },
      {
        name: { es: "Kinder Melt", en: "Kinder Melt" },
        description: {
          es: "Rellena de Kinder bien cremoso y coronada con una barrita que se funde.",
          en: "Filled with creamy Kinder and topped with a melting bar.",
        },
        price: "$4.300",
        image: "/productos/kinder-melt.webp",
      },
      {
        name: { es: "Coconut Bliss", en: "Coconut Bliss" },
        description: {
          es: "Chocolate blanco y coco rallado para los que buscan algo distinto y suave.",
          en: "White chocolate and shredded coconut for those after something soft and different.",
        },
        price: "$3.800",
        image: "/productos/coconut-bliss.webp",
      },
      {
        name: { es: "Oreo & Nutella", en: "Oreo & Nutella" },
        description: {
          es: "El clásico que nunca falla: Oreo, dulce de leche y Nutella en cada mordida.",
          en: "The classic that never fails: Oreo, dulce de leche and Nutella in every bite.",
        },
        price: "$3.900",
        image: "/productos/oreo-nutella.webp",
      },
      {
        name: { es: "Doble Chocolate", en: "Double Chocolate" },
        description: {
          es: "Masa de cacao con trozos de chocolate y una pizca de sal marina. Intensa.",
          en: "Cocoa dough with chocolate chunks and a pinch of sea salt. Intense.",
        },
        price: "$3.500",
        image: "/productos/doble-chocolate.webp",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Nuestra historia",
      en: "Our story",
    },
    title: {
      es: "Horneado a mano, hecho con obsesión",
      en: "Handmade, baked with obsession",
    },
    body: {
      es: [
        "Urban Cookies nació en una cocina de Tigre, probando masas hasta dar con la textura justa: crocante por fuera y bien tierna por dentro. Lo que empezó como un antojo entre amigos se volvió la cookie que todos en el barrio quieren repetir.",
        "Horneamos en tandas chicas, con ingredientes de verdad y rellenos generosos. Cada cookie sale del horno pensada para ese primer mordisco en el que el relleno todavía está tibio. Esa es nuestra promesa.",
      ],
      en: [
        "Urban Cookies was born in a kitchen in Tigre, testing doughs until we nailed the right texture: crisp outside and soft inside. What began as a craving among friends became the cookie everyone in the neighborhood wants again.",
        "We bake in small batches, with real ingredients and generous fillings. Every cookie leaves the oven made for that first bite, while the filling is still warm. That's our promise.",
      ],
    },
    highlights: [
      { value: "6", label: { es: "Sabores de autor", en: "Signature flavors" } },
      { value: "100%", label: { es: "Hechas a mano", en: "Handmade" } },
      { value: "Tigre", label: { es: "Envíos a tu puerta", en: "Delivery to your door" } },
    ],
    image: "/nosotros.webp",
  },
  contact: {
    title: {
      es: "Pedí tus cookies",
      en: "Order your cookies",
    },
    subtitle: {
      es: "Escribinos por WhatsApp con tus sabores favoritos y coordinamos la entrega en Tigre.",
      en: "Message us on WhatsApp with your favorite flavors and we'll arrange delivery in Tigre.",
    },
    whatsappMessage: {
      es: "¡Hola Urban Cookies! Quiero hacer un pedido 🍪",
      en: "Hi Urban Cookies! I'd like to place an order 🍪",
    },
  },
  seo: {
    title: {
      es: "Urban Cookies — Cookies artesanales en Tigre",
      en: "Urban Cookies — Artisan cookies in Tigre",
    },
    description: {
      es: "Cookies rellenas, gigantes y recién horneadas en Tigre. Pistacho, Nutella, Kinder y más. Pedí por WhatsApp y te las llevamos a tu puerta.",
      en: "Stuffed, oversized, freshly baked cookies in Tigre. Pistachio, Nutella, Kinder and more. Order on WhatsApp and we deliver to your door.",
    },
    keywords: [
      "cookies",
      "galletas artesanales",
      "cookies Tigre",
      "Urban Cookies",
      "cookies rellenas",
      "delivery Tigre",
    ],
    ogImage: "/hero.webp",
  },
};
