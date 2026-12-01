/**
 * Placeholder brand — the only place the name, lines, page labels, prices, and policies are defined.
 *
 * The name is not final. Change brand.name (one line) when the owner chooses it.
 * brand.tagline is a working line. brand.taglineStatus marks it as such in the UI.
 * The header uses assets/brand/fiorvelle_wordmark.png. The homepage hero
 * also shows assets/brand/fiorvelle_logo_full.png. Lifestyle pictures live
 * in assets/photos/. Replace those files (same names) when real samples arrive.
 *
 * Edit a price here. Metal tone is not a price.
 * One starterBracelet price covers gold tone and silver tone.
 * Charm prices depend only on tier: standard, premium, luxury, dangle.
 *
 * Palette and type live in css/tokens.css. Swap colors there.
 * Never put an API key, admin token, or Storefront secret in this file.
 */
(function (root) {
  'use strict';

  root.CS = {
    brand: {
      /** Approved wordmark. Fiorvelle replaces the provisional MOOD & CO. name. */
      name: 'Fiorvelle',
      /** Approved tagline. */
      tagline: 'Collect your happy.',
      taglineStatus: 'approved',
      promise: 'Jewelry for individuality, memories, personal growth, and everyday happiness.',
      /** Homepage headline. The approved tagline, not a placeholder. */
      hero: 'Collect your happy.',
      heroNote: '',
      heroSupport: 'A bracelet made of the moments you want to keep.',
      lines: {
        story: 'Italian charms are interchangeable links. They form the bracelet itself.',
        charm: 'A little charm for a feeling you want close.',
        versions: 'For teens, students, teachers, mothers, and women at work.',
        rules: 'Choose a bracelet. Choose the links. Keep adding to the story.',
      },
      storagePrefix: 'fiorvelle.preview',
    },

    /**
     * Public site URL for sitemap, robots, and share tags.
     * Change this one line when a custom domain is connected. No trailing slash.
     */
    site: {
      url: 'https://muriahlee.github.io/italian-charm-studio',
    },

    /**
     * Concept pictures of flat 9mm Italian link bracelets. Not product photos.
     * To use real samples, replace the files in assets/photos/ and keep these names.
     */
    photos: {
      hero: 'assets/photos/hero.jpg',
      story: 'assets/photos/story.jpg',
      membership: 'assets/photos/membership.jpg',
      gold: 'assets/photos/gold.jpg',
      silver: 'assets/photos/silver.jpg',
      share: 'assets/photos/gold.jpg',
    },

    /**
     * Leave every ID empty until the ad account exists. Empty IDs load nothing.
     * Do not commit a pixel ID you do not intend to publish; these are public by nature.
     */
    analytics: {
      metaPixelId: '',
      tiktokPixelId: '',
      ga4MeasurementId: '',
    },

    seo: {
      defaultTitle: 'Fiorvelle | Collect your happy.',
      defaultDescription: 'Fiorvelle. Collect your happy. First month $49.99, then $24.99 a month. 3-month minimum. Preview, not open for orders.',
      pages: {
        home: {
          title: 'Fiorvelle | Collect your happy.',
          description: 'Fiorvelle Monthly Collection. First month $49.99 includes the starter bracelet and 2 charms, then $24.99 a month. 3-month minimum. Preview, not open for orders.',
        },
        club: {
          title: 'Fiorvelle Monthly Collection | Fiorvelle',
          description: 'Join Fiorvelle Monthly Collection. First month $49.99, then $24.99 every month. 3-month minimum. Preview, not open for orders.',
        },
        builder: {
          title: 'The Atelier | Fiorvelle',
          description: 'Build a Fiorvelle bracelet from flat 9mm Italian links. A standard wrist is about 18 links. Preview, not open for orders.',
        },
        faq: {
          title: 'FAQ and size guide | Fiorvelle',
          description: 'Sizing, the 3-month membership minimum, cancellation after month three, shipping estimate, returns, and care. Draft answers for review.',
        },
        shop: {
          title: 'Shop charms | Fiorvelle',
          description: 'Italian charm links from $12.99. Gold tone and silver tone are the same price. Concept illustrations, not product photographs.',
        },
        cart: {
          title: 'Shopping bag | Fiorvelle',
          description: 'Review your Fiorvelle bag. Checkout is not connected yet. No payment is taken in this preview.',
        },
      },
    },

    /**
     * Visible page names. Filenames stay short; labels come from here.
     * Wear Your Story is the bracelet builder and the primary call to action.
     */
    pages: {
      home: { href: './index.html', label: 'Home' },
      builder: { href: './builder.html', label: 'Build Your Bracelet' },
      shop: { href: './shop.html', label: 'Shop Charms' },
      gold: { href: './gold.html', label: 'The Golden Edit' },
      silver: { href: './silver.html', label: 'The Silver Edit' },
      teacher: { href: './teacher.html', label: 'The Teacher Edit' },
      selflove: { href: './shop.html?mood=love', label: 'The Self-Love Edit' },
      little: { href: './shop.html?mood=little', label: 'The Little Things Edit' },
      best: { href: './bestsellers.html', label: 'The Studio Edit' },
      fresh: { href: './new.html', label: 'New Arrivals' },
      gifts: { href: './gifts.html', label: 'Gifts' },
      giftedit: { href: './gifts.html', label: 'The Gift Edit' },
      club: { href: './club.html', label: 'Fiorvelle Monthly Collection' },
      card: { href: './happy-card.html', label: 'The Happy Card' },
      dashboard: { href: './dashboard.html', label: 'Account' },
      vault: { href: './vault.html', label: 'Account' },
      about: { href: './about.html', label: 'About' },
      faq: { href: './faq.html', label: 'FAQ' },
      cart: { href: './cart.html', label: 'Shopping Bag' },
      privacy: { href: './privacy.html', label: 'Privacy Policy' },
      shipping: { href: './shipping.html', label: 'Shipping Policy' },
      returns: { href: './returns.html', label: 'Returns Policy' },
      terms: { href: './subscription-terms.html', label: 'Subscription Terms' },
      siteTerms: { href: './terms.html', label: 'Terms' },
      referral: { href: './ambassador.html', label: 'Referral' },
    },

    /** Header links, in order. Membership is the main path. */
    nav: ['club', 'shop', 'collections', 'gifts'],
    /** Collection menu. Not a sales ranking. */
    edits: ['gold', 'silver', 'teacher', 'selflove', 'little', 'giftedit'],
    footerNav: ['shop', 'club', 'card', 'gifts', 'dashboard', 'gold', 'silver', 'about', 'faq', 'privacy', 'shipping', 'returns', 'terms', 'siteTerms', 'cart'],

    /**
     * Retail prices in US dollars.
     * starterBracelet is the empty 9mm bracelet in either gold or silver.
     */
    prices: {
      starterBracelet: 24.99,
      standard: 12.99,
      /** Premium crystal links. Luxury links use this same price until a separate luxury price is set. */
      premium: 15.99,
      luxury: 15.99,
      dangle: 17.99,
      tool: 6.99,
      /** Not a customer offer. The $34.99 set is below the cost of its pieces and is not shown. */
      bundle: 34.99,
      /** First month of Fiorvelle Monthly Collection. Later months use clubMonthly. */
      firstMonth: 49.99,
      clubMonthly: 24.99,
      /** Prototype default for the gift-box add-on. Change it here before launch. */
      giftBox: 6.99,
      plainLink: 5.99,
    },

    /**
     * Bracelet examples use the plain starter plus this many standard charms.
     * Totals are calculated. Do not hardcode them in the pages.
     */
    priceExamples: [
      { charms: 0, label: 'Plain bracelet' },
      { charms: 2, label: 'Plus 2 charms' },
      { charms: 3, label: 'Plus 3 charms' },
      { charms: 6, label: 'Plus 6 charms' },
      { charms: 9, label: 'Plus 9 charms' },
      { charms: 18, label: 'Fully customized, 18 charms' },
    ],

    priceNotes: {
      metal: 'Gold tone and silver tone of the same design are the same price.',
      club: 'First month includes the starter bracelet in its presentation box plus 2 charms. Then the monthly price every month after. 3-month minimum. Plus applicable sales tax. Preview, not open for orders.',
      preview: 'Preview. Not open for orders.',
      plainLink: 'One extra plain link. Same price in gold tone or silver tone.',
    },

    /**
     * Link count.
     * links = round((wristInches * 25.4 + comfortMm) / linkPitchMm)
     * then clamped to minLinks..maxLinks.
     * 6.5 in → (165.1 + 10) / 9.5 = 18.43 → 18 links.
     * Pitch is the middle of a 9–9.5mm Italian link; comfort is about 1cm.
     */
    sizing: {
      linkPitchMm: 9.5,
      comfortMm: 10,
      minLinks: 16,
      maxLinks: 21,
      wrists: [5.5, 6, 6.5, 6.75, 7, 7.5],
      defaultWrist: 6.5,
    },

    shipping: {
      /**
       * Do not show a free-shipping progress bar until this is explicitly approved.
       * The number below is only a placeholder for that future decision.
       */
      thresholdApproved: false,
      /** Placeholder amount. Not an approved offer. */
      freeThreshold: 75,
      /** Estimate for the first supplier batch only. Not a delivery promise. */
      firstBatchEstimate:
        'The first batch is estimated to ship in about 2–3 weeks after the supplier sends it. That is an estimate, not a promised delivery date.',
      policy:
        'Shipping cost is calculated at secure checkout. A complimentary-shipping threshold has not been approved. The first batch is estimated to ship in about 2–3 weeks after the supplier sends it. That is an estimate for the launch batch only, not a promised delivery date.',
    },

    /**
     * Optional honest seasonal note. Leave message empty to hide it.
     * Do not use this for countdown timers or stock claims.
     */
    giftSeason: {
      deadline: '',
      message: '',
    },

    materialsNote:
      'Production pieces are planned in 316L stainless steel, with nickel-release testing before they are sold. This prototype uses illustrated demo products. It does not claim a finished certification, and it does not describe the jewelry as hypoallergenic or tarnish-proof.',

    returnsNote:
      'Draft for review. This preview does not accept returns or payments. Before launch, decide the return window, who pays return shipping, and whether a worn or changed link can come back.',

    careNote:
      'Wipe the links with a soft dry cloth. Take the bracelet off for swimming, perfume, and lotion. This preview does not claim the jewelry is waterproof, tarnish-proof, or hypoallergenic.',

    checkoutNote: 'Preview. Checkout is not connected, and no payment is taken. Add a Shopify domain or a Stripe Payment Link in config when an account exists.',

    /**
     * Trust badges. Empty by default — nothing is shown until real items are added.
     * Shape: [{ id, title, detail }]
     * Only add a badge when the claim is true (a real policy, a real test result).
     */
    trustBadges: [],

    club: {
      charmsPerShipment: 2,
      minMonths: 3,
      prepaidMonths: [3, 6, 12],
      firstShipment: [
        'The starter bracelet',
        'A champagne presentation box with a black velvet raised insert',
        'The first two charms',
        'A numbered positivity card',
        'A sticker',
      ],
      laterShipment: [
        'Two new charms',
        'A numbered positivity card',
        'A sticker',
        'A black keepsake jewelry box tied with Fiorvelle Rose ribbon',
      ],
    },

    /**
     * Happy Card. digitalCollectionUrl is what a future QR code should open.
     * Leave it empty until the live collection address exists. This prototype
     * does not invent a scannable code.
     */
    card: {
      digitalCollectionUrl: '',
      sections: [
        { id: 'motivation', title: 'Your Motivation' },
        { id: 'encouragement', title: 'Your Encouragement' },
        { id: 'reminder', title: 'Your Happy Reminder' },
        { id: 'charms', title: 'Your Charms' },
      ],
    },

    /**
     * Waitlist and other forms. Leave waitlistEndpoint empty to store addresses
     * on this device only. When you have a list provider, set a URL that accepts
     * POST JSON { email, source }. Do not put a secret in this file.
     */
    forms: {
      /** POST JSON { email, source }. Leave empty to avoid a paid form service. */
      waitlistEndpoint: '',
      /** Optional mailto fallback. Leave empty. Do not commit a personal address. */
      notifyEmail: '',
    },

    /** How a link is opened, removed, and replaced with the assembly tool. */
    howto: [
      { title: 'Open', text: 'Use the assembly tool to release the link beside the one you want to change. The bracelet stays the length you measured.' },
      { title: 'Remove', text: 'Slide the plain link, or the decorative link you are retiring, out of the row.' },
      { title: 'Replace', text: 'Slide the new link in, the same 9mm width, and close the connection with the tool. Gold tone and silver tone are a finish, not a different size or price.' },
    ],

    /** The fixed studio set. Savings are computed from these charm ids plus the starter. */
    bundle: {
      id: 'bundle-five',
      sku: 'SET-FIVE',
      name: 'Bracelet + Five Charms',
      charmIds: ['heart-little', 'daisy', 'coffee-cup', 'plane', 'pearl-button'],
    },

    products: {
      starter: {
        id: 'starter',
        sku: 'BR-START',
        name: 'Plain starter bracelet',
        priceKey: 'starterBracelet',
        type: 'bracelet',
        description: 'A full row of plain 9mm links, sold on its own as a gift or an extra. The membership’s first month already includes a starter bracelet in its presentation box.',
        inventory: { gold: null, silver: null },
      },
      plainLink: {
        id: 'plain-link',
        sku: 'LINK-PLAIN',
        name: 'Additional plain link',
        priceKey: 'plainLink',
        type: 'link',
        description: 'One plain 9mm link, for a repair or a resize. Same link in gold tone or silver tone.',
        inventory: { gold: null, silver: null },
      },
      tool: {
        id: 'tool',
        sku: 'TOOL-ASM',
        name: 'Charm-changing tool',
        priceKey: 'tool',
        description: 'The small tool for opening a 9mm link so you can remove one and slide another into its place.',
      },
      giftBox: {
        id: 'gift-box',
        sku: 'GIFT-BOX',
        name: 'Gift box',
        priceKey: 'giftBox',
        description: 'A rigid box and a card, so the bracelet can be given as a finished gift.',
      },
    },

    commerce: {
      /** 'local-demo', 'shopify-storefront', or 'stripe-payment-link'. */
      provider: 'local-demo',
      shopify: {
        domain: '',
        storefrontApiVersion: '2025-01',
        /**
         * Leave this blank in the repo.
         * Prefer a backend that holds the Storefront token and returns checkoutUrl.
         * Never commit an Admin API key.
         */
        storefrontAccessToken: '',
      },
      /**
       * Full https Payment Link from the Stripe Dashboard. Leave empty.
       * Set commerce.provider to 'stripe-payment-link' only after the link exists.
       * Do not commit a secret key. A Payment Link URL is public, but leave it blank until launch.
       */
      stripePaymentLink: '',
    },

    /**
     * Order history for My Bracelet.
     * 'local-demo' stores labeled demo orders on this device.
     * Set this to the checkout provider id when real orders exist.
     */
    orders: {
      provider: 'local-demo',
    },

    /**
     * Future stylist endpoint. The browser posts the sentence and a small context object.
     * The server calls the model. No model API key belongs in this repository.
     */
    stylist: {
      endpoint: '',
    },

    referral: {
      status: 'coming-soon',
      note: 'A referral program is planned. It is not open. There is no code to share and no commission to claim.',
    },

    features: {
      showPrototypeFlag: true,
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
