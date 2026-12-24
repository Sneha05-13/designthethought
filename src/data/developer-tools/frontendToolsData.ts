import type { DeveloperToolDefinition } from "../developerTools";

export const frontendCssTools: DeveloperToolDefinition[] = [
  {
    slug: "css-gradient-generator",
    name: "CSS Gradient Generator",
    shortDescription:
      "Build linear, radial, and conic CSS gradients with interactive color stops, angle control, and live preview.",
    h1: "CSS Gradient Generator",
    subtitle:
      "Adjust linear angles, radial shapes, and multi-stop colors visually, then copy clean cross-browser CSS.",
    seoTitle: "CSS Gradient Generator — Linear & Radial",
    metaDescription:
      "Build linear, radial, and conic CSS gradients interactively in your browser. Customize angles, color stops, live preview, and copy clean CSS rules.",
    category: "Frontend & CSS",
    categoryId: "frontend-css",
    iconName: "layers",
    keywords: ["css gradient", "linear gradient", "radial gradient", "conic gradient"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "How the CSS Gradient Generator Works",
      paragraphs: [
        "CSS gradients paint smooth color transitions directly in the browser without downloading background image files. Switching between linear-gradient, radial-gradient, and conic-gradient lets you craft hero washes, soft button highlights, and radial accents cleanly.",
        "Adjusting stop percentages lets you create either gentle multi-color fades or crisp color bands, and the generated CSS includes a solid fallback background color before background-image.",
      ],
      steps: [
        "Select Linear, Radial, or Conic gradient type.",
        "Pick colors and drag stop percentages, or add extra color stops.",
        "Inspect the live swatch preview and click Copy CSS.",
      ],
    },
    useCases: [
      "Create subtle light-blue surface fades for hero containers or callout cards without image assets.",
      "Prototype radial spotlight backdrops or conic ring accents cleanly in pure CSS.",
      "Export standards-compliant CSS declarations paired with a solid fallback background color.",
    ],
    workedExample: {
      label: "135-degree soft sky-to-ice linear gradient output",
      input: "Type: Linear | Angle: 135deg | #eff6ff (0%) -> #dbeafe (100%)",
      output: "background: #eff6ff;\nbackground-image: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);",
    },
    faqs: [
      {
        question: "Do CSS gradients slow down page loading?",
        answer:
          "No. Unlike PNG or JPEG background textures, CSS gradients require zero extra HTTP requests and scale cleanly across Retina displays.",
      },
      {
        question: "Why does the output include both background and background-image?",
        answer:
          "Providing a solid background color fallback ensures readable contrast even in environments that strip or simplify gradient properties.",
      },
      {
        question: "Can I add more than two colors to one gradient?",
        answer:
          "Yes. Add custom color stops anywhere between 0% and 100% and adjust each stop position independently.",
      },
    ],
    relatedSlugs: [
      "color-palette-generator",
      "color-contrast-checker",
      "css-box-shadow-generator",
    ],
  },
  {
    slug: "color-palette-generator",
    name: "Color Palette Generator",
    shortDescription:
      "Generate harmonious 5-color palettes, lock favorite swatches, and inspect HEX, RGB, and HSL codes.",
    h1: "Color Palette Generator",
    subtitle:
      "Explore analogous, monochromatic, complementary, triadic, or random palettes while locking colors you want to keep.",
    seoTitle: "Color Palette Generator — HEX, RGB & HSL",
    metaDescription:
      "Generate harmonious 5-color UI palettes in your browser. Lock favorite swatches, cycle harmonies, and copy HEX, RGB, HSL, or CSS custom properties.",
    category: "Frontend & CSS",
    categoryId: "frontend-css",
    iconName: "palette",
    keywords: ["color palette", "hex rgb hsl", "ui color scheme", "harmonious colors"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "How Harmonious Color Palettes Are Generated",
      paragraphs: [
        "Consistent UI design usually starts with one anchor hue paired with balanced accents and neutral shades. Using HSL color math (hue, saturation, lightness), this generator computes analogous, complementary, triadic, monochromatic, or randomized five-swatch combinations locally.",
        "Whenever you find a strong primary blue or surface shade, lock that column so regenerating replaces only the unlocked swatches.",
      ],
      steps: [
        "Select a harmony rule or Random mode.",
        "Click Lock on any color column you want to preserve.",
        "Click Generate Palette, copy individual HEX/RGB/HSL values, or copy all swatches together.",
      ],
    },
    useCases: [
      "Explore coordinated primary, accent, and soft surface shades around an existing brand color.",
      "Generate HSL-balanced complementary or analogous swatches while locking approved brand HEX values.",
      "Copy HEX, RGB, and HSL tokens directly into Tailwind themes or :root CSS variables.",
    ],
    workedExample: {
      label: "Locked slate primary paired with analogous sky swatches",
      input: "Harmony: Analogous | Lock #1e40af",
      output: "#1e40af (rgb 30,64,175) · #2563eb · #3b82f6 · #93c5fd · #eff6ff",
    },
    faqs: [
      {
        question: "What is the difference between HEX, RGB, and HSL?",
        answer:
          "All three represent the same sRGB colors: HEX is compact 6-digit hexadecimal notation, RGB specifies 0–255 red/green/blue channels, and HSL organizes color intuitively by hue angle, saturation, and lightness.",
      },
      {
        question: "Should I still check text readability on generated colors?",
        answer:
          "Yes. Always pair any text color against its intended background inside the Color Contrast Checker to verify WCAG AA/AAA compliance.",
      },
      {
        question: "Which harmony mode works best for minimalist editorial interfaces?",
        answer:
          "Monochromatic or analogous palettes usually work best for reading-focused apps because they establish clear visual hierarchy without competing bright accents.",
      },
    ],
    relatedSlugs: [
      "color-contrast-checker",
      "css-gradient-generator",
      "css-boilerplate-generator",
    ],
  },
  {
    slug: "color-contrast-checker",
    name: "Color Contrast Checker",
    shortDescription:
      "Calculate exact WCAG 2.1 contrast ratios for foreground and background colors with AA/AAA pass badges.",
    h1: "WCAG Color Contrast Checker",
    subtitle:
      "Test foreground text against background colors for AA and AAA readability with accessible alternatives.",
    seoTitle: "WCAG Color Contrast Checker — AA & AAA",
    metaDescription:
      "Calculate WCAG 2.1 contrast ratios between text and background colors locally. Verify AA and AAA passes with live previews and accessible fixes.",
    category: "Frontend & CSS",
    categoryId: "frontend-css",
    iconName: "contrast",
    keywords: ["wcag contrast checker", "color contrast ratio", "accessibility aa aaa"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "How WCAG Contrast Ratios Work",
      paragraphs: [
        "Readable typography depends on luminance contrast between foreground text and its background surface, not just aesthetic taste. Using the W3C relative luminance formula, this checker calculates contrast from 1:1 (identical colors) up to 21:1 (pure black on white).",
        "Under WCAG 2.1, standard body text needs at least 4.5:1 for AA compliance (7.0:1 for AAA), while large headings (18pt / 24px regular or 14pt / 18.67px bold) require 3.0:1 for AA.",
      ],
      steps: [
        "Pick or type HEX codes for foreground text and background color (or click Swap).",
        "Inspect live normal and large sample text along with AA and AAA status badges.",
        "If contrast falls short, apply the suggested accessible text shade with one click.",
      ],
    },
    useCases: [
      "Audit muted gray metadata text and badge labels against tinted card backgrounds before launch.",
      "Verify button label legibility across primary blue and light-surface hover states.",
      "Find the nearest AA-compliant shade (4.5:1+) without abandoning your brand hue.",
    ],
    workedExample: {
      label: "Primary slate-blue ink tested against soft blue surface",
      input: "Foreground: #1e3a8a | Background: #eff6ff",
      output: "Contrast Ratio: 9.76:1 — AA Normal: Pass, AAA Normal: Pass, AA Large: Pass",
    },
    faqs: [
      {
        question: "What counts as large text in WCAG guidelines?",
        answer:
          "WCAG defines large text as at least 18pt (24px) normal weight or 14pt (approximately 18.67px) bold weight.",
      },
      {
        question: "How does the accessible alternative suggestion work?",
        answer:
          "When your text color fails the 4.5:1 threshold, the tool adjusts lightness along your chosen hue until it reaches at least 4.5:1 against the active background.",
      },
      {
        question: "Does WCAG contrast also apply to icons and form borders?",
        answer:
          "WCAG 2.1 Non-text Contrast (Success Criterion 1.4.11) requires at least 3.0:1 contrast for active UI components, focus rings, and meaningful icons.",
      },
    ],
    relatedSlugs: [
      "color-palette-generator",
      "css-gradient-generator",
      "css-box-shadow-generator",
    ],
  },
  {
    slug: "css-box-shadow-generator",
    name: "CSS Box Shadow Generator",
    shortDescription:
      "Design subtle or layered multi-shadow elevation effects with offset, blur, spread, opacity, and copyable CSS.",
    h1: "CSS Box Shadow Generator",
    subtitle:
      "Fine-tune horizontal, vertical, blur, spread, inset, and multi-layer shadows with live card preview.",
    seoTitle: "CSS Box Shadow Generator — Layered CSS",
    metaDescription:
      "Design single or multi-layer CSS box-shadow effects visually. Fine-tune X/Y offsets, blur, spread, opacity, and inset shadows, then copy clean CSS.",
    category: "Frontend & CSS",
    categoryId: "frontend-css",
    iconName: "square",
    keywords: ["css box shadow", "shadow generator", "layered css shadows"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Building Layered CSS Shadows",
      paragraphs: [
        "Natural UI elevation rarely uses a single heavy black blur. Pairing a tight, subtle contact shadow with a softer ambient shadow creates crisp depth without muddy borders.",
        "Add or toggle multiple shadow layers, switch any layer between drop and inset shadow, and copy clean RGBA box-shadow declarations ready for stylesheets.",
      ],
      steps: [
        "Select a layer and drag sliders for X offset, Y offset, blur, spread, and opacity.",
        "Click Add Layer to stack realistic multi-pass shadows or toggle inset.",
        "Preview on the live surface card and click Copy CSS.",
      ],
    },
    useCases: [
      "Craft subtle layered card elevation that separates UI surfaces cleanly without heavy dark borders.",
      "Tune soft inner (inset) shadows for recessed search bars, toggles, or code editors.",
      "Replace opaque black drop shadows with tinted RGBA shadows suited for light blue backgrounds.",
    ],
    workedExample: {
      label: "Two-layer soft editorial card shadow declaration",
      input: "Layer 1: 0 1px 2px rgba(15,23,42,0.05) + Layer 2: 0 8px 24px rgba(37,99,235,0.08)",
      output: "box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05), 0 8px 24px rgba(37, 99, 235, 0.08);",
    },
    faqs: [
      {
        question: "What is the difference between blur radius and spread radius?",
        answer:
          "Blur widens and softens the shadow edge smoothly, while spread expands or shrinks the solid shadow shape itself before blurring applies.",
      },
      {
        question: "Can I stack multiple shadows in standard CSS?",
        answer:
          "Yes. CSS box-shadow supports comma-separated layers rendered front-to-back, which lets you combine tight key shadows with broad soft shadows.",
      },
      {
        question: "Do complex box-shadow stacks affect scrolling performance?",
        answer:
          "Moderately blurred shadows on static cards perform fine, though animating large box-shadow properties directly can trigger repaints compared to composited opacity changes.",
      },
    ],
    relatedSlugs: [
      "css-border-radius-generator",
      "css-gradient-generator",
      "css-flexbox-playground",
    ],
  },
  {
    slug: "css-flexbox-playground",
    name: "CSS Flexbox Playground",
    shortDescription:
      "Experiment visually with flex-direction, justify-content, align-items, wrap, gap, and dynamic child items.",
    h1: "CSS Flexbox Playground",
    subtitle:
      "Arrange flex items interactively, add or remove boxes, inspect alignment axes, and copy container CSS.",
    seoTitle: "CSS Flexbox Playground — Visual Tester",
    metaDescription:
      "Test CSS Flexbox properties interactively in your browser. Adjust flex-direction, justify-content, align-items, wrap, and gap with copyable CSS.",
    category: "Frontend & CSS",
    categoryId: "frontend-css",
    iconName: "layoutGrid",
    keywords: ["css flexbox playground", "flexbox generator", "justify-content align-items"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Understanding CSS Flexbox Axes",
      paragraphs: [
        "Flexbox distributes space along a single main axis (horizontal in row, vertical in column) and aligns children across the perpendicular cross axis.",
        "Experimenting with justify-content, align-items, flex-wrap, and gap side-by-side clarifies how child boxes behave when wrapping onto multiple rows.",
      ],
      steps: [
        "Choose container rules for flex-direction, justify-content, align-items, wrap, and gap.",
        "Add, select, or remove flex items inside the live stage to see wrapping behavior.",
        "Copy the generated .flex-container CSS snippet into your stylesheet.",
      ],
    },
    useCases: [
      "Prototype responsive header bars, evenly spaced pill groups, and centered empty states visually.",
      "Compare justify-content: space-between against space-evenly and gap spacing before writing CSS.",
      "Verify multi-line wrap behavior and align-content distribution as item counts grow.",
    ],
    workedExample: {
      label: "Wrapped toolbar row with 12px gap",
      input: "direction: row | wrap: wrap | justify: space-between | align: center | gap: 12px",
      output: ".flex-container {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}",
    },
    faqs: [
      {
        question: "When does align-content take effect?",
        answer:
          "align-content controls spacing between wrapped rows or columns, so it only changes layout when flex-wrap is set to wrap (or wrap-reverse) and items span multiple lines.",
      },
      {
        question: "Should I use gap instead of margins between flex items?",
        answer:
          "In modern browsers, gap is cleaner because it spaces items only between neighbors without leaving trailing margin on outer edges.",
      },
      {
        question: "When is CSS Grid better than Flexbox?",
        answer:
          "Use Flexbox for one-dimensional rows or wrapping pills, and reach for CSS Grid when items must align strictly across both rows and columns simultaneously.",
      },
    ],
    relatedSlugs: [
      "css-boilerplate-generator",
      "css-box-shadow-generator",
      "css-border-radius-generator",
    ],
  },
  {
    slug: "css-border-radius-generator",
    name: "CSS Border Radius Generator",
    shortDescription:
      "Customize all four corners independently in px or %, pick preset UI shapes, and copy border-radius CSS.",
    h1: "CSS Border Radius Generator",
    subtitle:
      "Control top-left, top-right, bottom-right, and bottom-left corners with shape presets and live preview.",
    seoTitle: "CSS Border Radius Generator — Live CSS",
    metaDescription:
      "Customize all four CSS border-radius corners in px or % with linked toggles, UI shape presets, live preview, and one-click stylesheet code copy.",
    category: "Frontend & CSS",
    categoryId: "frontend-css",
    iconName: "square",
    keywords: ["border radius generator", "css corners", "rounded corners css"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "How CSS Border Radius Values Work",
      paragraphs: [
        "When all four corners match, a single shorthand value like border-radius: 12px keeps CSS concise. Setting independent corners outputs clockwise values starting from top-left, top-right, bottom-right, then bottom-left.",
        "Switching units between pixels and percentages lets you design crisp UI cards, pill badges, circular avatars, or asymmetric callout shapes.",
      ],
      steps: [
        "Click a preset shape or adjust individual corner sliders in px or %.",
        "Toggle Linked Corners to scale all four corners symmetrically.",
        "Inspect the shape preview and click Copy CSS.",
      ],
    },
    useCases: [
      "Fine-tune asymmetric chat bubbles, pull-out drawers, or attached input-and-button pairs.",
      "Establish consistent nested corner radii between outer cards and inner buttons.",
      "Compare percentage vs. pixel corner curves on rectangular containers before shipping.",
    ],
    workedExample: {
      label: "Speech-bubble corner configuration in clockwise CSS shorthand",
      input: "TL: 20px | TR: 20px | BR: 20px | BL: 4px",
      output: "border-radius: 20px 20px 20px 4px;",
    },
    faqs: [
      {
        question: "What order do four-value border-radius rules follow?",
        answer:
          "CSS applies four values clockwise starting at top-left: top-left, top-right, bottom-right, bottom-left.",
      },
      {
        question: "How do I create a pill button reliably in CSS?",
        answer:
          "Set a large pixel radius such as 9999px (rather than 50%) on rectangular buttons so short and wide buttons keep evenly rounded ends instead of turning elliptical.",
      },
      {
        question: "What formula keeps nested rounded cards visually concentric?",
        answer:
          "Set the inner element's border-radius equal to the outer card's radius minus the padding between them (for example 16px outer minus 6px padding equals 10px inner).",
      },
    ],
    relatedSlugs: [
      "css-box-shadow-generator",
      "css-gradient-generator",
      "css-flexbox-playground",
    ],
  },
];
