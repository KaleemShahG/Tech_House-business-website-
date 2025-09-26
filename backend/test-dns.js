const dns = require("dns");

// MongoDB Atlas host check
dns.resolve("cluster0.fwayb0j.mongodb.net", (err, addresses) => {
  if (err) {
    console.error("❌ DNS Resolve Error:", err);
  } else {
    console.log("✅ DNS Resolve Success. IP Addresses:");
    console.log(addresses);
  }
});
