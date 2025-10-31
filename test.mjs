import { Client, Account } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://sfo.cloud.appwrite.io/v1") // ✅ Correct endpoint for your region
  .setProject("6904809a00256a2fc6a7"); // 🔹 Replace with your actual Project ID

const account = new Account(client);

// Test the connection
(async () => {
  try {
    const response = await account.createAnonymousSession();
    console.log("✅ Connected successfully:", response);
  } catch (error) {
    console.error("❌ Connection failed:", error);
  }
})();
