// Quản lý ảnh thương hiệu cho mọi embed.
// Tự dò file đặt trong thư mục assets/ (kể cả logo.gif, endd.png, standard (3).gif)
// và chuẩn hóa tên file đính kèm (attachment://...) để không dính khoảng trắng hay hết hạn CDN.
const fs = require("fs");
const path = require("path");
const { AttachmentBuilder } = require("discord.js");
const config = require("./config.js");

const ASSETS_DIR = path.join(__dirname, "assets");

const IMAGES = {
  logo: {
    candidates: [
      "logo.png",
      "ChatGPT Image 01_33_58 5 thg 6, 2026.png",
      "logo.gif",
      "logo.webp",
    ],
    attachmentPrefix: "logo",
    fallback: config.IMAGES.logo,
  },
  banner: {
    candidates: ["banner.gif", "banner.png", "endd.png", "banner.webp"],
    attachmentPrefix: "banner",
    fallback: config.IMAGES.banner,
  },
  legit: {
    candidates: ["legit.gif", "standard (3).gif", "legit.png"],
    attachmentPrefix: "legit",
    fallback: config.IMAGES.legitGif,
  },
};

function findAsset(key) {
  const entry = IMAGES[key];
  if (!entry) return null;
  for (const candidate of entry.candidates) {
    const filePath = path.join(ASSETS_DIR, candidate);
    if (fs.existsSync(filePath)) {
      const ext = path.extname(candidate) || ".png";
      return {
        filePath,
        attachmentName: `${entry.attachmentPrefix}${ext}`,
      };
    }
  }
  return null;
}

function resolveRef(key) {
  const found = findAsset(key);
  if (found) return `attachment://${found.attachmentName}`;
  return IMAGES[key]?.fallback || null;
}

function resolveFile(key) {
  const found = findAsset(key);
  if (!found) return null;
  return new AttachmentBuilder(found.filePath, {
    name: found.attachmentName,
  });
}

module.exports = {
  logo: resolveRef("logo"),
  banner: resolveRef("banner"),
  legit: resolveRef("legit"),
  logoFile: () => resolveFile("logo"),
  bannerFile: () => resolveFile("banner"),
  legitFile: () => resolveFile("legit"),
  // Gom các file đính kèm cần thiết cho một lần gửi tin nhắn (tự bỏ trùng).
  collectFiles: (...keys) =>
    [...new Set(keys)]
      .map((key) => resolveFile(key))
      .filter(Boolean),
};
