const { google } = require('googleapis');
const { HttpsProxyAgent } = require('https-proxy-agent');

const credentials = {
  type: "service_account",
  project_id: "cladeagent-linkedin-to-sheets",
  private_key_id: "f286884653af3cedeabc527f3ab1db7b3d5453fa",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDesmuq4T10BlUy\niBI1IEsKYjRKKI/KXwplYkSvZNT/syrAiogSZu3GQXM05a6R26VkgmklzO+gW6ID\nhB1hRcORjof5IUf1WU5UTExh2iajuDmQ6D9TW07gacgSKmchdC02mLl9sH+RXvPp\n7Ezf+5yzIt8aETSMkOvbZ1ADuYYF/W01mK0oLF8hYTrgKvj33clFnVGUa2hVrEr9\nwXL+NCA2p5Aljk+DjM2ogQWFmW1a/NI9ifpCZSHQRzmBeANegFvxvCjyY+psDtQw\nBsIz/m7jE2CS81bdg9s1Zd3o1a3lYdFzQ0d1tp3oUZt3HN7vUf49820N1KwGPA/a\n3K99SE/3AgMBAAECggEAEd3quXj8vzRK3ZUBMPX4T0r1uwVqE+hwIxYxQIksdZ9g\nTLZQmHldlkxl+9Z5nQYsTNYRrZC1oP35D6Mn4EgCmsj+q8Q5y7twh17fufIQq436\nQGABxKRMvcB+5sY0JAD4J6s1JppkgbtGgnwM5uN+/PhNQgAjYSu3YJD3YHUgBZbb\nPbFB0eyfwlHfCf3J+rmCdQvLuwU1TZ2Bv9w6h9TCRWP+yp2vDjSsvhWpc7EpYmxi\nsKqaocT4IP8owqh2zc85s6uyO4W1l/GvGqy2/KXc7mWsXh2EsVhbv3bh2hE+4Z0E\nLmPzlPUUB33wE/yk8dheMxpY4W++sVt4f0sNhoZFsQKBgQDwx19c5lp47t331TMM\nE4o+78CAMe8OBDmnKvisK/XsENpPMIRonxpgyTV8CEFZyPxVa4KbASQ176Vnx3lJ\nr0HIEiAxOzDq/juB/OKKu1hldhCXwc+aY4uT1ofDcpuvr0GXXkOBbuVmizuTrEYP\nN5HJiA3nO3KR9qNIRYygns6HfQKBgQDsxmv484IqBaQC4Q6Ek+tKhwZcAfDlO5il\ntE6NLA7G4pmJ3JMFxAi6DdIh6eNFWXAfe8ndb23RAOXlgK28M/c5qQLNAX/eukzk\nV8NxJghoD+P6AHg4APp3F9moSqVzBSap5dzqG9F12dNZZYiS1ZTGNxZPAo24Pglz\nOAyJfDvXgwKBgQDhWwljbuqAw7kXDAGyLNu4mjdHBPVk3gmD79E9fAu5PfDGK3fS\nYA+VRN19UFCyE04xOOXN5BybKshaQLXBhHoCIwzkZy0a1Ian3CPAiyZqGD3he/Gt\n47uwzBrXkH4sydCPNxfhngSxnGFPju8nsPAPevrgUKCkAv7CVu4PK3PMFQKBgB04\nf6rBopa9C3ivfbMu7iLMdyRzuN8Rc80/a1JQ1aIF5Rz2c86KWulbO0ukKcAtQYEh\nLdB+J/dbPQQN1WMcpq4fBZF3VeiO5V5o1l3oa7EsBN6doDiJJl/8OYhjbfe78wGU\ntKbPuBHrSAIIXcqBQVMVCVPG5OaQAWqOyD1Pb7MxAoGADQc046NvEQmMl9/ttg5S\nUrHI6e9xkpW/tAV6pGsKJ7dvNLJ3b/SUYy8ulRW+jO+Q/H9NHrF1d4zZB5tryYTR\nk40ynCYI/SJDiR+aB6xmiSE6gpdQeW2ZCuBGZP+xGt+5/StMCZgeUroQRsNJOmTr\nNuPphxC3U5cm2fHQTKttzBw=\n-----END PRIVATE KEY-----\n",
  client_email: "claude-agent@cladeagent-linkedin-to-sheets.iam.gserviceaccount.com",
  client_id: "116418074321930984245",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
};

const SPREADSHEET_ID = '10KAE7oNt1cqhGxbZ2r_uqAyvb_dvlIc41XDG9eZmgS8';

async function testSheetsAPI() {
  console.log("=== Google Sheets API Test ===\n");

  // Configure proxy if available
  const proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy;
  let httpOptions = {};
  if (proxyUrl) {
    console.log("   Using proxy:", proxyUrl.substring(0, 50) + '...');
    const agent = new HttpsProxyAgent(proxyUrl);
    httpOptions = { agent };
    // Set the http agent on the google client
    google.options({ http2: false });
  }

  // Step 1: Authenticate
  console.log("1. Authenticating with service account...");
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: [
      'https://www.googleapis.com/auth/spreadsheets',
      'https://www.googleapis.com/auth/drive',
    ],
  });

  const authClient = await auth.getClient();
  console.log("   Authentication successful\n");

  const sheets = google.sheets({ version: 'v4', auth: authClient });
  const drive = google.drive({ version: 'v3', auth: authClient });

  // Step 2: Test reading the existing spreadsheet
  console.log("2. Reading your existing spreadsheet...");
  try {
    const meta = await sheets.spreadsheets.get({
      spreadsheetId: SPREADSHEET_ID,
      fields: 'properties.title,sheets.properties.title',
    });
    console.log(`   Title: "${meta.data.properties.title}"`);
    console.log(`   Sheets: ${meta.data.sheets.map(s => s.properties.title).join(', ')}`);

    const readResponse = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'A1:Z10',
    });
    if (readResponse.data.values && readResponse.data.values.length > 0) {
      console.log(`   Found ${readResponse.data.values.length} rows:`);
      readResponse.data.values.forEach(row => {
        console.log(`     | ${row.join(' | ')} |`);
      });
    } else {
      console.log("   Sheet is empty");
    }
    console.log("   READ: OK\n");
  } catch (err) {
    console.log(`   READ FAILED: ${err.message}`);
    if (err.response && err.response.data) {
      console.log(`   Details:`, JSON.stringify(err.response.data.error || err.response.data, null, 2));
    }
    console.log();
  }

  // Step 3: Test writing to the existing spreadsheet
  console.log("3. Writing a test row to your spreadsheet...");
  try {
    const appendResponse = await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: 'A:Z',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [['API Test', 'Write Access Confirmed', new Date().toISOString()]],
      },
    });
    console.log(`   Appended to: ${appendResponse.data.updates.updatedRange}`);
    console.log("   WRITE: OK\n");
  } catch (err) {
    console.log(`   WRITE FAILED: ${err.message}`);
    if (err.response && err.response.data) {
      console.log(`   Details:`, JSON.stringify(err.response.data.error || err.response.data, null, 2));
    }
    console.log();
  }

  // Step 4: Create a new spreadsheet to test full API access
  console.log("4. Creating a new test spreadsheet...");
  let newSpreadsheetId;
  try {
    const createResponse = await sheets.spreadsheets.create({
      requestBody: {
        properties: { title: 'API Test - ' + new Date().toISOString() },
        sheets: [{ properties: { title: 'TestSheet' } }],
      },
    });
    newSpreadsheetId = createResponse.data.spreadsheetId;
    console.log(`   Created: ${newSpreadsheetId}`);
    console.log("   CREATE: OK\n");
  } catch (err) {
    console.log(`   CREATE FAILED: ${err.message}`);
    if (err.response && err.response.data) {
      console.log(`   Details:`, JSON.stringify(err.response.data.error || err.response.data, null, 2));
    }
    console.log();
  }

  // Step 5: Clean up
  if (newSpreadsheetId) {
    console.log("5. Cleaning up test spreadsheet...");
    try {
      await drive.files.delete({ fileId: newSpreadsheetId });
      console.log("   Deleted test spreadsheet");
      console.log("   DELETE: OK\n");
    } catch (err) {
      console.log(`   DELETE FAILED: ${err.message}\n`);
    }
  }

  console.log("=== Test Complete ===");
}

testSheetsAPI().catch(err => {
  console.error("\nFATAL ERROR:", err.message);
  if (err.response && err.response.data) {
    console.error("Details:", JSON.stringify(err.response.data.error || err.response.data, null, 2));
  }
  process.exit(1);
});
