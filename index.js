const https = require("https");
const crypto = require("crypto");

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    }).on("error", reject);
  });
}

function sha256(s) {
  return crypto.createHash("sha256").update(s).digest("hex");
}

async function main() {
  const url = process.argv[2] || "https://newsclip.com/general/";
  const res = await fetchText(url);

  const body = res.body || "";
  const checksum = sha256(body);
  console.log(JSON.stringify({
    url,
    status: res.status,
    bytes: Buffer.byteLength(body, "utf8"),
    checksum
  }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
