"use strict";

const fs = require("fs");
const path = require("path");

const ITEM_COUNT = 1000;
const OUTPUT_FILE = path.join(__dirname, "db.json");

const initialTags = [
  { id: "tag-1", name: "Sosyal" },
  { id: "tag-2", name: "İş" },
  { id: "tag-3", name: "Finans" },
  { id: "tag-4", name: "E-posta" },
];

const platformPrefixes = [
  "Google",
  "GitHub",
  "Netflix",
  "Spotify",
  "Amazon",
  "Twitter",
  "LinkedIn",
  "Notion",
  "Figma",
  "Dropbox",
  "Slack",
  "Trello",
  "Discord",
  "Zoom",
  "YouTube",
  "Medium",
  "Udemy",
  "Miro",
  "Canva",
  "OpenAI",
];

const platformSuffixes = [
  "Account",
  "Portal",
  "Workspace",
  "Dashboard",
  "Profile",
  "Vault",
  "Panel",
  "Center",
  "Hub",
  "App",
];

const descriptionPrefixes = [
  "Günlük kullanım hesabı",
  "Yedek giriş bilgisi",
  "İki faktörlü doğrulama ile kullanılan hesap",
  "Ekip erişimi için tanımlanmış kayıt",
  "Sık kullanılan kişisel hesap",
  "Abonelik yönetimi için kullanılan hesap",
  "Test amaçlı oluşturulmuş giriş bilgisi",
  "Arşivde tutulan eski kayıt",
  "Mobil uygulama için kullanılan hesap",
  "Web paneline erişim sağlayan hesap",
];

function createName(index) {
  const prefix = platformPrefixes[index % platformPrefixes.length];
  const suffix = platformSuffixes[index % platformSuffixes.length];
  return `${prefix} ${suffix} ${index + 1}`.slice(0, 50);
}

function createPassword(index) {
  return `Pass${index + 1}Secure2026Xy`.slice(0, 250);
}

function createDescription(index) {
  const prefix = descriptionPrefixes[index % descriptionPrefixes.length];
  return `${prefix}. Kayıt numarası ${index + 1} için oluşturulmuş açıklama metni.`.slice(
    0,
    5000,
  );
}

function createTagIds(index) {
  const count = initialTags.length;
  const first = initialTags[index % count]?.id;
  const second = initialTags[(index + 3) % count]?.id;
  const third = initialTags[(index + 6) % count]?.id;

  const raw =
    index % 5 === 0
      ? [first, second, third]
      : index % 2 === 0
        ? [first, second]
        : [first];

  return [...new Set(raw.filter(Boolean))];
}

const now = Date.now();
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const stepMs = Math.floor(ONE_YEAR_MS / ITEM_COUNT);

const items = Array.from({ length: ITEM_COUNT }, (_, i) => ({
  id: `item-${i + 1}`,
  name: createName(i),
  password: createPassword(i),
  description: createDescription(i),
  tagIds: createTagIds(i),
  createdAt: new Date(now - (ITEM_COUNT - 1 - i) * stepMs).toISOString(),
}));

const db = { items, tags: initialTags };

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(db, null, 2), "utf-8");

console.log(
  `✓ db.json oluşturuldu — ${items.length} item, ${initialTags.length} tag.`,
);
