const branding = require("./branding.js");
const config = require("./config.js");

const ORDER_FOOTER_FIELD = {
  name: "> <a:pin1999:1116682907675799573> Đặt Hàng & Hỗ Trợ Nhanh",
  value: `> Chọn nút **Tạo Đơn Mua Hàng** bên dưới hoặc vào <#${config.TICKET_CHANNEL_ID}> • Web: ${config.SHOP_URL}`,
  inline: false,
};

const item = (emoji, label, price) => ({
  name: `${emoji} ${label}:`,
  value: `\`\`\`PRICE : ${price}\`\`\``,
  inline: false,
});

module.exports = {
  mainPriceList: {
    title: "<:acherryblossombl:1116689608005124096> BẢNG GIÁ DỊCH VỤ • SHARK STORE",
    description:
      `<a:kingscrown:1116681967505784862> **Hệ thống cung cấp tài khoản bản quyền & dịch vụ số uy tín**\n` +
      `> <:shark_flash:1578078782453977252> Giao hàng & kích hoạt nhanh • <:shark_shield:1578078784987594843> Bảo hành **1-đổi-1** trọn thời hạn gói\n\n` +
      `<:4439star9:1512142545419899070> **1.** Chọn danh mục sản phẩm ở menu bên dưới để xem bảng giá chi tiết\n` +
      `<:7899shinystar1:1512142913428258867> **2.** Bấm nút **Tạo Đơn Mua Hàng** ngay bên dưới hoặc tại <#${config.TICKET_CHANNEL_ID}>\n` +
      `<:6336bunnycomet:1512142819140173976> **3.** Kiểm tra đơn uy tín tại <#${config.LEGIT_CHANNEL_ID}> • Đặt tự động tại [sharkstore.id.vn](${config.SHOP_URL})`,
    color: 0x0099ff,
    imageUrl: branding.banner,
    footer: {
      text: "Shark Store • Digital Marketplace • Bảo hành 1-đổi-1 trọn gói",
      iconURL: branding.logo,
    },
    selectMenuPlaceholder: "👇 Nhấn vào đây để chọn danh mục sản phẩm",
  },

  priceCategories: [
    {
      id: "discord_nicho",
      label: "N1tr0 B00st",
      description: "N1tr0 D1sc0rd Chính Chủ & Login.",
      emoji: "<a:4563paymentnitro:1407393939522322645>",
      embed: {
        title: "<:70226nitrostylediamond:1407393958786502666> Bảng Giá N1tr0 B00st <a:93436nitrowumpus:1407393965623349288>",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n 1 Tháng", "140.000 VNĐ"),
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n 2 Tháng", "170.000 VNĐ"),
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n 4 Tháng", "310.000 VNĐ"),
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n 6 Tháng", "450.000 VNĐ"),
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n 12 Tháng (Gia Hạn Hàng Tháng)", "870.000 VNĐ"),
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n 12 Tháng (Nâng 1 Lần Trọn Gói)", "1.190.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "discord_trial",
      label: "N1tr0 Trial",
      description: "N1tr0 Dành Cho Tài Khoản Tạo Trên 1 Tháng.",
      emoji: "<:53164nitrostyleopal:1407393950687297708>",
      embed: {
        title: "Bảng giá N1tr0 Trial",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<a:4563paymentnitro:1407393939522322645>", "L1ch0 Bust L0g1n Trial (Lần Đầu) 4 Tháng", "130.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "decor_discord",
      label: "Decor D1sc0rd",
      description: "Khung Dec0r & Hiệu Ứng Profile Độc Lạ.",
      emoji: "<:acherryblossombl:1116689608005124096>",
      embed: {
        title: "Bảng Giá Khung Dec0r & Hiệu Ứng",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:acherryblossombl:1116689608005124096>", "Liên Hệ Tư Vấn Mẫu Decor Ưng Ý", "Liên Hệ (Tạo Ticket gửi mẫu để báo giá)"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "boost_sv",
      label: "B00st Server",
      description: "Nâng Cấp Máy Chủ Lên Level 3.",
      emoji: "<:21366galaxystore:1512143059243241552>",
      embed: {
        title: "Bảng Giá B00st Server",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:21366galaxystore:1512143059243241552>", "14x Boost Server Lv3 1 Tháng", "260.000 VNĐ"),
          item("<:21366galaxystore:1512143059243241552>", "14x Boost Server Lv3 2 Tháng", "350.000 VNĐ"),
          item("<:21366galaxystore:1512143059243241552>", "14x Boost Server Lv3 4 Tháng", "630.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "sporify_premium",
      label: "Sp0t1fy Pr3mium",
      description: "Nghe nhạc bản quyền không quảng cáo.",
      emoji: "<:35773spotify:1407413986340765787>",
      embed: {
        title: "Bảng Giá Sp0tify Premium",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:35773spotify:1407413986340765787>", "Spotify Individual 1 Tháng (Chính Chủ)", "70.000 VNĐ"),
          item("<:35773spotify:1407413986340765787>", "Spotify Individual 3 Tháng (Chính Chủ)", "190.000 VNĐ"),
          item("<:35773spotify:1407413986340765787>", "Spotify Individual 6 Tháng (Chính Chủ)", "350.000 VNĐ"),
          item("<:35773spotify:1407413986340765787>", "Spotify Individual 12 Tháng (Chính Chủ)", "630.000 VNĐ"),
          item("<:35773spotify:1407413986340765787>", "Spotify Premium 6 Tháng (Add Fam)", "210.000 VNĐ"),
          item("<:35773spotify:1407413986340765787>", "Spotify Premium 12 Tháng (Add Fam)", "350.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "yt_premium",
      label: "Y0utub3 Premium",
      description: "Y0utube Không Quảng Cáo & YouTube Music.",
      emoji: "<:6409youtubegif:1512142884894412870>",
      embed: {
        title: "Bảng Giá Y0uTube Premium",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:6409youtubegif:1512142884894412870>", "YouTube Premium 1 Tháng (Chính Chủ)", "40.000 VNĐ"),
          item("<:6409youtubegif:1512142884894412870>", "YouTube Premium 3 Tháng (Chính Chủ)", "210.000 VNĐ"),
          item("<:6409youtubegif:1512142884894412870>", "YouTube Premium 6 Tháng (Chính Chủ)", "400.000 VNĐ"),
          item("<:6409youtubegif:1512142884894412870>", "YouTube Premium 12 Tháng (Chính Chủ)", "700.000 VNĐ"),
          item("<:6409youtubegif:1512142884894412870>", "YouTube Premium 1 Tháng (Chủ Fam - Add 5 Người)", "100.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "netflix_premium",
      label: "Netflix Premium",
      description: "Xem Netflix 4K Ultra HD Riêng Tư.",
      emoji: "<a:8211netflixlogo:1407393941577273425>",
      embed: {
        title: "<a:8211netflixlogo:1407393941577273425> Bảng Giá Netflix Premium",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Private (1 Slot Riêng) 1 Tháng", "80.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Private (1 Slot Riêng) 3 Tháng", "230.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Private (1 Slot Riêng) 6 Tháng", "420.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Private (1 Slot Riêng) 12 Tháng", "770.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Extra (1 Acc Riêng Tư) 1 Tháng", "130.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Extra (1 Acc Riêng Tư) 3 Tháng", "380.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Extra (1 Acc Riêng Tư) 6 Tháng", "760.000 VNĐ"),
          item("<:9827netflixlogo:1512143036300132382>", "Netflix Extra (1 Acc Riêng Tư) 12 Tháng", "1.470.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "chatgpt",
      label: "Chat GPT",
      description: "Chat GPT Plus - GPT-4o, GPT-o1 & DALL-E.",
      emoji: "<:44559newchatgptlogoround:1512143360696127770>",
      embed: {
        title: "Bảng Giá Chat GPT Plus",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:44559newchatgptlogoround:1512143360696127770>", "Chat GPT Plus 1 Tháng (Cấp Acc)", "140.000 VNĐ"),
          item("<:44559newchatgptlogoround:1512143360696127770>", "Chat GPT Plus 1 Tháng (Nâng Cấp Chính Chủ)", "660.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "super_grok",
      label: "Super Grok",
      description: "Mô hình AI siêu thông minh từ xAI.",
      emoji: "<:grok_ai:1578078779891257374>",
      embed: {
        title: "<:grok_ai:1578078779891257374> Bảng Giá Super Grok",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:grok_ai:1578078779891257374>", "Super Grok 1 Tháng (Cấp Acc)", "210.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "gg_one",
      label: "Gemini Pro / Drive 5TB",
      description: "Gemini Pro AI + Dung lượng Google Drive 5TB.",
      emoji: "<:3935googlechrome:1512142425920110602>",
      embed: {
        title: "Bảng Giá Gemini Pro / Google Drive 5TB",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:3935googlechrome:1512142425920110602>", "Gemini Pro / Drive 5TB 4 Tháng", "140.000 VNĐ"),
          item("<:3935googlechrome:1512142425920110602>", "Gemini Pro / Drive 5TB 12 Tháng", "350.000 VNĐ"),
          item("<:3935googlechrome:1512142425920110602>", "Gemini Pro / Drive 5TB 18 Tháng (Chủ Fam)", "2.100.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "adobe",
      label: "Ad0be Creative Cloud",
      description: "Tài Khoản Ad0be Bản Quyền Full App (20+ app).",
      emoji: "<:70357adobe:1407393960938180688>",
      embed: {
        title: "Bảng Giá Adobe Creative Cloud Full App",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:70357adobe:1407393960938180688>", "Adobe Pro (Full App) 1 Tháng", "120.000 VNĐ"),
          item("<:70357adobe:1407393960938180688>", "Adobe Pro (Full App) 3 Tháng", "280.000 VNĐ"),
          item("<:70357adobe:1407393960938180688>", "Adobe Pro (Full App) 6 Tháng", "490.000 VNĐ"),
          item("<:70357adobe:1407393960938180688>", "Adobe Pro (Full App) 12 Tháng", "910.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "capcut_pro",
      label: "Capcut Pro",
      description: "Edit Nâng Cao, Hiệu Ứng Pro & Xuất 4K.",
      emoji: "<:69836capcut:1407393955762667733>",
      embed: {
        title: "Bảng Giá Capcut Pro",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:69836capcut:1407393955762667733>", "CapCut Pro 1 Tháng (Cấp Acc)", "110.000 VNĐ"),
          item("<:69836capcut:1407393955762667733>", "CapCut Pro 12 Tháng (Nâng Cấp Chính Chủ)", "700.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "canva_pro",
      label: "Canva Pro",
      description: "Mở Khóa Template, Kho Ảnh 100M+ & AI Magic.",
      emoji: "<:41448canva:1407393947898216528>",
      embed: {
        title: "Bảng Giá Canva Pro",
        color: 0x0099ff,
        imageUrl: branding.banner,
        fields: [
          item("<:41448canva:1407393947898216528>", "Canva Edu 12 Tháng (Chính Chủ)", "140.000 VNĐ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "facebook_service",
      label: "Dịch Vụ Facebook",
      description: "Tăng Like, Follow, View, Member tương tác thật.",
      emoji: "<:facebook_shop:1578078774736584714>",
      embed: {
        title: "<:facebook_shop:1578078774736584714> Bảng Giá Dịch Vụ Facebook",
        color: 0x1877f2,
        imageUrl: branding.banner,
        fields: [
          item("<:facebook_shop:1578078774736584714>", "Tăng Like Bài Viết", "Liên Hệ"),
          item("<:facebook_shop:1578078774736584714>", "Tăng View Story", "Liên Hệ"),
          item("<:facebook_shop:1578078774736584714>", "Tăng Follow Cá Nhân", "Liên Hệ"),
          item("<:facebook_shop:1578078774736584714>", "Tăng Follow Fanpage", "Liên Hệ"),
          item("<:facebook_shop:1578078774736584714>", "Tăng Thích/Theo Dõi Fanpage", "Liên Hệ"),
          item("<:facebook_shop:1578078774736584714>", "Tăng Thành Viên Nhóm", "Liên Hệ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "tiktok_service",
      label: "Dịch Vụ TikTok",
      description: "Tăng View, Follow, Tim, Share đẩy xu hướng.",
      emoji: "<:tiktok_shop:1578078777123012799>",
      embed: {
        title: "<:tiktok_shop:1578078777123012799> Bảng Giá Dịch Vụ TikTok",
        color: 0x00f2ea,
        imageUrl: branding.banner,
        fields: [
          item("<:tiktok_shop:1578078777123012799>", "Tăng Lượt Xem (View)", "Liên Hệ"),
          item("<:tiktok_shop:1578078777123012799>", "Tăng Follow Kênh", "Liên Hệ"),
          item("<:tiktok_shop:1578078777123012799>", "Tăng Tim Video", "Liên Hệ"),
          item("<:tiktok_shop:1578078777123012799>", "Tăng Lượt Share", "Liên Hệ"),
          item("<:tiktok_shop:1578078777123012799>", "Tăng Yêu Thích (Lưu Video)", "Liên Hệ"),
          ORDER_FOOTER_FIELD,
        ],
      },
    },
    {
      id: "bot_discord",
      label: "Tạo Bot Discord",
      description: "Dịch vụ thiết kế & cho thuê Bot Discord Shop tự động.",
      emoji: "<a:botdiscord:1117016867257712681>",
      embed: {
        title: "<a:botdiscord:1117016867257712681> BẢNG GIÁ DỊCH VỤ TẠO BOT DISCORD • SHARK STORE",
        color: 0x00ff99,
        imageUrl: branding.banner,
        fields: [
          {
            name: "<a:kingscrown:1116681967505784862> GÓI SETUP TRỌN GÓI (VĨNH VIỄN)",
            value: "Dành cho khách hàng muốn sở hữu bot hoàn chỉnh:",
            inline: false,
          },
          {
            name: "<:3339shinystar2:1512142205094068367> STARTER — 200.000đ",
            value: "```• Cài bot vào server sẵn có của khách\n• Bảng giá + Ticket + VietQR cơ bản\n• Hỗ trợ setup 1 lần```",
            inline: false,
          },
          {
            name: "<:4439star9:1512142545419899070> STANDARD — 500.000đ",
            value: "```• Tất cả quyền lợi của Starter\n• + Hệ thống Legit / Review tự động\n• + Log đơn hàng chi tiết\n• + Tuỳ chỉnh màu sắc & tên shop\n• + Hỗ trợ kỹ thuật 30 ngày```",
            inline: false,
          },
          {
            name: "<:70226nitrostylediamond:1407393958786502666> PREMIUM — 1.000.000đ",
            value: "```• Tất cả quyền lợi của Standard\n• + Dashboard Web quản lý bot\n• + Thống kê doanh thu tự động\n• + Custom branding nhận diện độc quyền\n• + Hỗ trợ kỹ thuật 3 tháng```",
            inline: false,
          },
          {
            name: "<:21366galaxystore:1512143059243241552> GÓI THUÊ BOT THEO THÁNG",
            value: "Dành cho shop muốn bot chạy 24/24 chi phí siêu tiết kiệm:",
            inline: false,
          },
          {
            name: "<:3339shinystar2:1512142205094068367> BASIC — 99.000đ / tháng",
            value: "```• Hoạt động trên 1 server\n• Bảng giá tương tác + Ticket + VietQR```",
            inline: false,
          },
          {
            name: "<:4439star9:1512142545419899070> PRO — 199.000đ / tháng",
            value: "```• Tất cả quyền lợi của Basic\n• + Hệ thống Legit tự động + Log + Thống kê đơn```",
            inline: false,
          },
          {
            name: "<:70226nitrostylediamond:1407393958786502666> VIP — 399.000đ / tháng",
            value: "```• Tất cả quyền lợi của Pro\n• + Dashboard Web quản lý\n• + Hỗ trợ kỹ thuật ưu tiên 24/7```",
            inline: false,
          },
          {
            name: "> <a:pin1999:1116682907675799573> Đặt Làm Bot Ngay",
            value: `> Bấm nút **Đặt Mua Ngay** bên dưới hoặc vào <#${config.TICKET_CHANNEL_ID}> • Web: ${config.SHOP_URL}`,
            inline: false,
          },
        ],
      },
    },
  ],
  setupLegit: {
    success: (channel) =>
      `✅ Kênh legit đã được thiết lập thành công là ${channel}.\nTin nhắn mẫu đã được gửi vào kênh.`,
    noPermission: "❌ Bạn không có quyền Administrator để sử dụng lệnh này.",
  },

  legitCheck: {
    triggerPrefix: ["+1 legit", "+1 Legit", "+ Legit", "+legit", "+Legit"],

    wrongFormatReminder: function () {
      return `🤔 Sai cú pháp rồi bạn ơi! Vui lòng gõ theo mẫu sau:\n\`\`\`+1 legit <Tên Sản Phẩm Ở Đây>\`\`\``;
    },

    reactions: [
      "<a:ahentick:1116681945947058237>",
      "<a:806802450589679626:1370805888285282375>",
      "<a:1245987073203245108:1380556872209268747>",
    ],

    embed: {
      title: "<a:ahentick:1116681945947058237> ĐÁNH GIÁ UY TÍN • SHARK STORE",

      description: function (userMessage, orderCount, author) {
        const productName = userMessage
          .replace(/^\+\s*(1\s*)?legit\s*/i, "")
          .trim();
        const productDisplay = productName ? `\`${productName}\`` : "`Đơn hàng Shark Store`";
        const customerLine = author ? `> <:1661shinystar6:1512141829758386226> **Khách hàng:** ${author}\n` : "";
        const orderLine = orderCount
          ? `> <a:kingscrown:1116681967505784862> **Đơn hàng uy tín thứ:** **#${orderCount}**\n`
          : "";

        return (
          `${customerLine}` +
          `> <:21366galaxystore:1512143059243241552> **Sản phẩm:** ${productDisplay}\n` +
          `${orderLine}\n` +
          `<:7899shinystar1:1512142913428258867> **Cảm ơn bạn đã tin tưởng và ủng hộ Shark Store!** <:1661shinystar6:1512141829758386226>`
        );
      },
      color: 0x00ff99,
      gifUrl: branding.legit,
    },
  },
};
