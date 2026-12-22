import type { Brand } from "../components/IntegrationLogo.vue";

export const nodeIcons = {
  schedule: "regular-clock",
  hubspot: "regular-megaphone",
  transform: "regular-shuffle",
  shopwell: "solid-shopwell",
} as const;

export type Node = keyof typeof nodeIcons;

const steps: Node[] = ["schedule", "hubspot", "transform", "shopwell"];

// Example workflows without real data behind them.
export const workflows = [
  {
    id: "export-customers",
    name: "Export new customers from Shopwell to HubSpot",
    description: "Creates HubSpot contacts for new Shopwell accounts.",
    status: "draft",
    steps,
    updatedMinutesAgo: 2,
  },
  {
    id: "sync-subscribers",
    name: "Sync newsletter subscribers from HubSpot to Shopwell",
    description: "Keeps Shopwell newsletter subscribers in line with HubSpot.",
    status: "draft",
    steps,
    updatedMinutesAgo: 2,
  },
  {
    id: "sync-orders",
    name: "Sync orders from Shopwell to HubSpot",
    description: "Creates HubSpot deals for new Shopwell orders every hour.",
    status: "draft",
    steps,
    updatedMinutesAgo: 2,
  },
];

/** The names of the brands that templates use. */
export const brandNames = {
  shopwell: "Shopwell",
  googleDrive: "Google Drive",
  dropbox: "Dropbox",
  slack: "Slack",
  discord: "Discord",
} satisfies Partial<Record<Brand, string>>;

export type TemplateBrand = keyof typeof brandNames;

// Example templates without real data behind them. Using one opens it in the workflow editor.
export const templates: {
  id: string;
  name: string;
  description: string;
  steps: TemplateBrand[];
}[] = [
  {
    id: "shopwell-orders-to-google-drive",
    name: "Shopwell Orders to Google Drive",
    description:
      "Save every new Shopwell order as a row in a Google Drive spreadsheet, ready for reporting.",
    steps: ["shopwell", "googleDrive"],
  },
  {
    id: "dropbox-images-to-shopwell-products",
    name: "Dropbox Images to Shopwell Products",
    description:
      "Add new images from a Dropbox folder to matching Shopwell products and report in Slack.",
    steps: ["dropbox", "shopwell", "slack"],
  },
  {
    id: "shopwell-reviews-to-discord",
    name: "Shopwell Reviews to Discord",
    description:
      "Post new Shopwell product reviews to a Discord channel and send a daily summary to Slack.",
    steps: ["shopwell", "discord", "slack"],
  },
];
