const assert = require("node:assert/strict");
const qr = require("./qr.js");

// Kiểm tra parseAmount với các cách viết tiền phổ biến & trường hợp biên.
const validCases = [
  ["300k", 300_000],
  ["300K", 300_000],
  ["300kđ", 300_000],
  ["300000", 300_000],
  ["300.000", 300_000],
  ["300,000vnd", 300_000],
  ["1.5tr", 1_500_000],
  ["1,5m", 1_500_000],
  ["1tr5", 1_500_000],
  ["1m25", 1_250_000],
  ["2k5", 2_500],
  ["1.500k", 1_500_000],
  ["1.5k", 1_500],
  ["1.15k", 1_150],
  ["50ngàn", 50_000],
  ["2củ", 2_000_000],
];
for (const [input, expected] of validCases) {
  assert.equal(qr.parseAmount(input), expected, `parseAmount(${input})`);
}

for (const bad of ["", "abc", "-300k", "1.200,000", "300.5", "300kk"]) {
  assert.equal(qr.parseAmount(bad), null, `parseAmount(${bad}) phải trả về null`);
}

async function run() {
  const replies = [];
  const fakeMessage = {
    reply: async (payload) => {
      replies.push(payload);
      return payload;
    },
  };

  await qr.executeMessage(fakeMessage, ["300k"]);
  let embed = replies.at(-1).embeds[0].toJSON();
  assert.match(embed.title, /<a:294064purplepaw:1515288184223825942>/);
  assert.equal(embed.thumbnail, undefined);
  assert.equal(embed.author, undefined);
  assert.equal(embed.fields.length, 3);
  assert.deepEqual(
    embed.fields.map((f) => Boolean(f.inline)),
    [true, true, false],
  );
  assert.ok(embed.fields.some((f) => /300\.000 VNĐ/.test(f.value)));
  assert.match(embed.image.url, /amount=300000/);
  assert.match(embed.image.url, /des=SHARKSTORE/);

  await qr.executeMessage(fakeMessage, ["1.5tr", "mua", "nitro"]);
  embed = replies.at(-1).embeds[0].toJSON();
  assert.ok(embed.fields.some((f) => /1\.500\.000 VNĐ/.test(f.value)));
  assert.match(embed.image.url, /amount=1500000/);
  assert.match(embed.image.url, /des=mua\+nitro/);

  await qr.executeMessage(fakeMessage, []);
  embed = replies.at(-1).embeds[0].toJSON();
  assert.ok(embed.fields.some((f) => /Tuỳ chọn theo đơn hàng/.test(f.value)));
  assert.doesNotMatch(embed.image.url, /amount=/);

  await qr.executeMessage(fakeMessage, ["500"]);
  assert.match(replies.at(-1).content, /1\.000/);

  await qr.executeMessage(fakeMessage, ["abc"]);
  assert.match(replies.at(-1).content, /\.qr 300k/);

  let slashReply;
  await qr.execute({
    options: {
      getInteger: (k) => (k === "sotien" ? 250_000 : null),
      getString: (k) => (k === "noidung" ? "DH01" : null),
    },
    reply: async (payload) => {
      slashReply = payload;
    },
  });
  const slashEmbed = slashReply.embeds[0].toJSON();
  assert.ok(slashEmbed.fields.some((f) => /250\.000 VNĐ/.test(f.value)));
  assert.match(slashEmbed.image.url, /amount=250000/);
  assert.match(slashEmbed.image.url, /des=DH01/);

  console.log("✅ Tất cả test cho qr.js đều pass.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
