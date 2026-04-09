const { google } = require('googleapis');

const credentials = {
  type: "service_account",
  project_id: "cladeagent-linkedin-to-sheets",
  private_key_id: "f286884653af3cedeabc527f3ab1db7b3d5453fa",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDesmuq4T10BlUy\niBI1IEsKYjRKKI/KXwplYkSvZNT/syrAiogSZu3GQXM05a6R26VkgmklzO+gW6ID\nhB1hRcORjof5IUf1WU5UTExh2iajuDmQ6D9TW07gacgSKmchdC02mLl9sH+RXvPp\n7Ezf+5yzIt8aETSMkOvbZ1ADuYYF/W01mK0oLF8hYTrgKvj33clFnVGUa2hVrEr9\nwXL+NCA2p5Aljk+DjM2ogQWFmW1a/NI9ifpCZSHQRzmBeANegFvxvCjyY+psDtQw\nBsIz/m7jE2CS81bdg9s1Zd3o1a3lYdFzQ0d1tp3oUZt3HN7vUf49820N1KwGPA/a\n3K99SE/3AgMBAAECggEAEd3quXj8vzRK3ZUBMPX4T0r1uwVqE+hwIxYxQIksdZ9g\nTLZQmHldlkxl+9Z5nQYsTNYRrZC1oP35D6Mn4EgCmsj+q8Q5y7twh17fufIQq436\nQGABxKRMvcB+5sY0JAD4J6s1JppkgbtGgnwM5uN+/PhNQgAjYSu3YJD3YHUgBZbb\nPbFB0eyfwlHfCf3J+rmCdQvLuwU1TZ2Bv9w6h9TCRWP+yp2vDjSsvhWpc7EpYmxi\nsKqaocT4IP8owqh2zc85s6uyO4W1l/GvGqy2/KXc7mWsXh2EsVhbv3bh2hE+4Z0E\nLmPzlPUUB33wE/yk8dheMxpY4W++sVt4f0sNhoZFsQKBgQDwx19c5lp47t331TMM\nE4o+78CAMe8OBDmnKvisK/XsENpPMIRonxpgyTV8CEFZyPxVa4KbASQ176Vnx3lJ\nr0HIEiAxOzDq/juB/OKKu1hldhCXwc+aY4uT1ofDcpuvr0GXXkOBbuVmizuTrEYP\nN5HJiA3nO3KR9qNIRYygns6HfQKBgQDsxmv484IqBaQC4Q6Ek+tKhwZcAfDlO5il\ntE6NLA7G4pmJ3JMFxAi6DdIh6eNFWXAfe8ndb23RAOXlgK28M/c5qQLNAX/eukzk\nV8NxJghoD+P6AHg4APp3F9moSqVzBSap5dzqG9F12dNZZYiS1ZTGNxZPAo24Pglz\nOAyJfDvXgwKBgQDhWwljbuqAw7kXDAGyLNu4mjdHBPVk3gmD79E9fAu5PfDGK3fS\nYA+VRN19UFCyE04xOOXN5BybKshaQLXBhHoCIwzkZy0a1Ian3CPAiyZqGD3he/Gt\n47uwzBrXkH4sydCPNxfhngSxnGFPju8nsPAPevrgUKCkAv7CVu4PK3PMFQKBgB04\nf6rBopa9C3ivfbMu7iLMdyRzuN8Rc80/a1JQ1aIF5Rz2c86KWulbO0ukKcAtQYEh\nLdB+J/dbPQQN1WMcpq4fBZF3VeiO5V5o1l3oa7EsBN6doDiJJl/8OYhjbfe78wGU\ntKbPuBHrSAIIXcqBQVMVCVPG5OaQAWqOyD1Pb7MxAoGADQc046NvEQmMl9/ttg5S\nUrHI6e9xkpW/tAV6pGsKJ7dvNLJ3b/SUYy8ulRW+jO+Q/H9NHrF1d4zZB5tryYTR\nk40ynCYI/SJDiR+aB6xmiSE6gpdQeW2ZCuBGZP+xGt+5/StMCZgeUroQRsNJOmTr\nNuPphxC3U5cm2fHQTKttzBw=\n-----END PRIVATE KEY-----\n",
  client_email: "claude-agent@cladeagent-linkedin-to-sheets.iam.gserviceaccount.com",
  client_id: "116418074321930984245",
  token_uri: "https://oauth2.googleapis.com/token",
};

async function debug() {
  // Step 1: Get access token
  console.log("1. Getting access token...");
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: [
      'https://www.googleapis.com/auth/spreadsheets',
      'https://www.googleapis.com/auth/drive',
    ],
  });
  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  const token = tokenResponse.token;
  console.log("   Token obtained:", token ? token.substring(0, 20) + '...' : 'NONE');

  // Step 2: Raw fetch to Sheets API
  console.log("\n2. Raw HTTP call to Sheets API...");
  const url = 'https://sheets.googleapis.com/v4/spreadsheets/10KAE7oNt1cqhGxbZ2r_uqAyvb_dvlIc41XDG9eZmgS8?fields=properties.title';
  const res = await fetch(url, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  console.log("   Status:", res.status, res.statusText);
  const contentType = res.headers.get('content-type');
  console.log("   Content-Type:", contentType);
  const body = await res.text();
  try {
    const json = JSON.parse(body);
    console.log("   Response (JSON):", JSON.stringify(json, null, 2));
  } catch {
    console.log("   Response (raw):", body.substring(0, 500));
  }

  // Step 3: Try creating a spreadsheet with raw fetch
  console.log("\n3. Raw HTTP call to create spreadsheet...");
  const createUrl = 'https://sheets.googleapis.com/v4/spreadsheets';
  const createRes = await fetch(createUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title: 'Debug Test' }
    })
  });
  console.log("   Status:", createRes.status, createRes.statusText);
  const createBody = await createRes.text();
  try {
    const json = JSON.parse(createBody);
    console.log("   Response (JSON):", JSON.stringify(json, null, 2));
    if (json.spreadsheetId) {
      console.log("\n   SUCCESS! Spreadsheet created:", json.spreadsheetId);
    }
  } catch {
    console.log("   Response (raw):", createBody.substring(0, 500));
  }
}

debug().catch(err => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
