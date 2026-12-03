const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("./config.js");
const branding = require("./branding.js");
const { generateVietQR } = require("./vietqr.js");

const MIN_AMOUNT = 1_000;
const MAX_AMOUNT = 1_000_000_000;

const UNIT_MULTIPLIERS = {
  k: 1_000,
  ngan: 1_000,
  "ngàn": 1_000,
  nghin: 1_000,
  "nghìn": 1_000,
  tr: 1_000_000,
  trieu: 1_000_000,
  "triệu": 1_000_000,
  m: 1_000_000,
  cu: 1_000_000,
  "củ": 1_000_000,
};

const UNIT_PATTERN = Object.keys(UNIT_MULTIPLIERS)
  .sort((a, b) => b.length - a.length)
  .join("|");
const GROUPED_THOUSANDS_RE = /^\d{1,3}([.,])\d{3}(?:\1\d{3})*$/;
const SHORTHAND_AMOUNT_RE = new RegExp(`^(\\d+)(${UNIT_PATTERN})(\\d+)$`);
const UNIT_AMOUNT_RE = new RegExp(`^([\\d.,]+)(${UNIT_PATTERN})$`);

// Chuyển chuỗi tiền viết tắt kiểu VN ("300k", "1.5tr", "1tr5", "300.000") thành số nguyên VND.
function parseAmount(raw) {
  const cleaned = String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/(vn[dđ]|[dđ])$/i, "");
  if (!cleaned) return null;

  const shorthand = cleaned.match(SHORTHAND_AMOUNT_RE);
  if (shorthand) {
    const [, intPart, unit, fracPart] = shorthand;
    return Math.round(Number(`${intPart}.${fracPart}`) * UNIT_MULTIPLIERS[unit]);
  }

  const withUnit = cleaned.match(UNIT_AMOUNT_RE);
  if (withUnit) {
    const [, numStr, unit] = withUnit;
    const multiplier = UNIT_MULTIPLIERS[unit];
    // "1.500k" nghĩa là 1,500 * 1,000, khác với "1.5k" (1,500đ) và "1.5tr" (1,500,000đ).
    if (multiplier === 1_000 && GROUPED_THOUSANDS_RE.test(numStr)) {
      return Number(numStr.replace(/[.,]/g, "")) * multiplier;
    }
    if (!/^\d+(?:[.,]\d+)?$/.test(numStr)) return null;
    return Math.round(Number(numStr.replace(",", ".")) * multiplier);
  }

  if (/^\d+$/.test(cleaned)) return Number(cleaned);
  if (GROUPED_THOUSANDS_RE.test(cleaned)) {
    return Number(cleaned.replace(/[.,]/g, ""));
  }
  return null;
}

function buildQrPayload({
  amount = null,
  memo = config.BANK_INFO.defaultMemo,
  isTicket = false,
} = {}) {
  const cleanMemo =
    String(memo || config.BANK_INFO.defaultMemo).trim() ||
    config.BANK_INFO.defaultMemo;
  const qrImageUrl = generateVietQR({
    amount,
    memo: cleanMemo,
  });

  const formattedAmount = amount
    ? `${Number(amount).toLocaleString("vi-VN")} VNĐ`
    : "Tuỳ chọn theo đơn hàng";

  const embed = new EmbedBuilder()
    .setAuthor({
      name: "SHARK STORE • THANH TOÁN VIETQR 24/7",
      iconURL: branding.logo,
    })
    .setTitle(
      "<a:294064purplepaw:1515288184223825942> THÔNG TIN CHUYỂN KHOẢN",
    )
    .setColor("#0099ff")
    .setThumbnail(branding.logo)
    .setDescription(
      isTicket
        ? "> Vui lòng quét mã **VietQR** bên dưới và gửi ảnh **bill chuyển khoản** vào ticket sau khi thanh toán thành công."
        : "> Quét mã **VietQR** bên dưới trên app ngân hàng để tự động điền số tiền & nội dung.",
    )
    .addFields(
      {
        name: "<a:39411brownbow:1515288160727339028> Ngân Hàng",
        value: `\`${config.BANK_INFO.bankName}\``,
        inline: true,
      },
      {
        name: "<:3339shinystar2:1512142205094068367> Số Tài Khoản",
        value: `\`${config.BANK_INFO.accountNo}\``,
        inline: true,
      },
      {
        name: "<:1661shinystar6:1512141829758386226> Chủ Tài Khoản",
        value: `\`${config.BANK_INFO.accountName}\``,
        inline: true,
      },
      {
        name: "<a:4563paymentnitro:1407393939522322645> Số Tiền",
        value: `\`${formattedAmount}\``,
        inline: true,
      },
      {
        name: "<:3629shinystar4:1512142399932076223> Nội Dung CK",
        value: `\`${cleanMemo}\``,
        inline: true,
      },
    )
    .setImage(qrImageUrl)
    .setFooter({
      text: "Shark Store • Quét mã VietQR để tự động điền tiền & nội dung",
      iconURL: branding.logo,
    })
    .setTimestamp();

  return {
    embeds: [embed],
    files: branding.collectFiles("logo"),
  };
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("qr")
    .setDescription("Hiển thị thông tin chuyển khoản + mã VietQR động")
    .addIntegerOption((option) =>
      option
        .setName("sotien")
        .setDescription("Số tiền cần chuyển (VND) - Tùy chọn")
        .setRequired(false)
        .setMinValue(MIN_AMOUNT),
    )
    .addStringOption((option) =>
      option
        .setName("noidung")
        .setDescription("Nội dung chuyển khoản - Tùy chọn")
        .setRequired(false)
        .setMaxLength(50),
    ),

  parseAmount,
  buildQrPayload,

  async execute(interaction) {
    const amount = interaction.options?.getInteger("sotien") || null;
    const memo =
      interaction.options?.getString("noidung") || config.BANK_INFO.defaultMemo;
    await interaction.reply(buildQrPayload({ amount, memo }));
  },

  async executeMessage(message, args = []) {
    let amount = null;
    let memo = config.BANK_INFO.defaultMemo;

    if (args.length > 0) {
      amount = parseAmount(args[0]);
      if (amount === null || !Number.isFinite(amount)) {
        return await message.reply({
          content:
            "❌ Số tiền không hợp lệ. Ví dụ: `.qr 300k`, `.qr 1.5tr`, `.qr 300000` hoặc `.qr 300k mua nitro` (gõ `.qr` nếu không cố định số tiền).",
          allowedMentions: { repliedUser: false },
        });
      }
      if (amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
        return await message.reply({
          content: `❌ Số tiền phải từ **${MIN_AMOUNT.toLocaleString("vi-VN")}** đến **${MAX_AMOUNT.toLocaleString("vi-VN")} VNĐ**.`,
          allowedMentions: { repliedUser: false },
        });
      }
      if (args.length > 1) {
        memo = args.slice(1).join(" ").trim().slice(0, 50) || memo;
      }
    }

    return await message.reply({
      ...buildQrPayload({ amount, memo }),
      allowedMentions: { repliedUser: false },
    });
  },
};
