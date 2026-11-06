// Diagnostic test script for Mailjet and Password Reset flow
// Does not log credentials or sensitive data

const key = process.env.MAIL_JET_API_KEY || process.env.MAILJET_API_KEY;
const secret = process.env.MAIL_JET_API_SECRET || process.env.MAILJET_API_SECRET || process.env.MAILJET_SECRET_KEY;
const mailFrom = process.env.MAIL_FROM;

console.log("=== Mailjet Credential Verification ===");
console.log("Key set:", Boolean(key));
console.log("Secret set:", Boolean(secret));
console.log("MAIL_FROM set:", Boolean(mailFrom));

if (!key || !secret) {
  console.error("Missing Mailjet API credentials in environment.");
  process.exit(1);
}

const auth = "Basic " + Buffer.from(key + ":" + secret).toString("base64");

try {
  console.log("\nConnecting to Mailjet REST API (v3/REST/sender)...");
  const senderRes = await fetch("https://api.mailjet.com/v3/REST/sender", {
    headers: { Authorization: auth },
  });

  console.log(`HTTP Status: ${senderRes.status} ${senderRes.statusText}`);
  if (!senderRes.ok) {
    const errorText = await senderRes.text();
    console.error("Mailjet API rejected credentials:", errorText);
  } else {
    const data = await senderRes.json();
    console.log(`Active/Configured Senders in Mailjet Account: ${data.Count}`);
    if (data.Data && Array.isArray(data.Data)) {
      data.Data.forEach((s, idx) => {
        const maskedEmail = s.Email ? s.Email.replace(/^(.{2})(.*)(@.*)$/, "$1***$3") : "unknown";
        console.log(`  [Sender ${idx + 1}] Status: ${s.Status}, Email: ${maskedEmail}, Name: ${s.Name || "(none)"}`);
      });
    }
  }

  // Also check user profile info to ensure account is active
  console.log("\nChecking Mailjet user profile (/v3/REST/user)...");
  const userRes = await fetch("https://api.mailjet.com/v3/REST/user", {
    headers: { Authorization: auth },
  });
  console.log(`HTTP Status: ${userRes.status} ${userRes.statusText}`);
  if (userRes.ok) {
    const userData = await userRes.json();
    console.log("Mailjet User info successfully fetched. Count:", userData.Count);
  }
} catch (err) {
  console.error("Error communicating with Mailjet API:", err);
}
