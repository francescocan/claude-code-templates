const { google } = require('googleapis');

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

async function testSheetsAPI() {
  console.log("=== Google Sheets API Test ===\n");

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
  console.log("   ✓ Authentication successful\n");

  const sheets = google.sheets({ version: 'v4', auth: authClient });
  const drive = google.drive({ version: 'v3', auth: authClient });

  // Step 2: Test access to the existing spreadsheet
  const existingSpreadsheetId = '10KAE7oNt1cqhGxbZ2r_uqAyvb_dvlIc41XDG9eZmgS8';
  console.log("2. Testing access to your existing spreadsheet...");
  try {
    const existingRead = await sheets.spreadsheets.values.get({
      spreadsheetId: existingSpreadsheetId,
      range: 'A1:Z10',
    });
    console.log("   ✓ READ access confirmed on existing sheet");
    if (existingRead.data.values && existingRead.data.values.length > 0) {
      console.log(`   ✓ Found ${existingRead.data.values.length} rows of data:`);
      existingRead.data.values.forEach(row => {
        console.log(`     | ${row.join(' | ')} |`);
      });
    } else {
      console.log("   ✓ Sheet is empty (no data yet)");
    }

    // Try writing a test row
    const testWrite = await sheets.spreadsheets.values.append({
      spreadsheetId: existingSpreadsheetId,
      range: 'A:Z',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [['API Test', 'Write Access Confirmed', new Date().toISOString()]],
      },
    });
    console.log(`   ✓ WRITE access confirmed - appended to: ${testWrite.data.updates.updatedRange}`);
    console.log();
  } catch (err) {
    console.log(`   ✗ Cannot access existing sheet: ${err.message}`);
    if (err.response) {
      console.log(`     Status: ${err.response.status}`);
      console.log(`     Hint: Share the sheet with: ${credentials.client_email}`);
    }
    console.log();
  }

  // Step 3: Create a new spreadsheet
  console.log("3. Creating a new test spreadsheet...");
  const createResponse = await sheets.spreadsheets.create({
    requestBody: {
      properties: {
        title: 'API Test Spreadsheet - ' + new Date().toISOString(),
      },
      sheets: [{ properties: { title: 'TestSheet' } }],
    },
  });

  const spreadsheetId = createResponse.data.spreadsheetId;
  const spreadsheetUrl = createResponse.data.spreadsheetUrl;
  console.log(`   ✓ Created spreadsheet: ${spreadsheetId}`);
  console.log(`   ✓ URL: ${spreadsheetUrl}\n`);

  // Step 4: Write data
  console.log("4. Writing data to the spreadsheet...");
  const writeResponse = await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: 'TestSheet!A1:C3',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [
        ['Name', 'Role', 'Status'],
        ['Claude', 'AI Assistant', 'Active'],
        ['Test', 'API Verification', 'Complete'],
      ],
    },
  });
  console.log(`   ✓ Updated ${writeResponse.data.updatedCells} cells\n`);

  // Step 5: Read data back
  console.log("5. Reading data back from the spreadsheet...");
  const readResponse = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'TestSheet!A1:C3',
  });
  console.log("   ✓ Data read successfully:");
  readResponse.data.values.forEach(row => {
    console.log(`     | ${row.join(' | ')} |`);
  });
  console.log();

  // Step 6: Append data
  console.log("6. Appending a new row...");
  const appendResponse = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'TestSheet!A:C',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [['Appended', 'Row', new Date().toISOString()]],
    },
  });
  console.log(`   ✓ Appended to range: ${appendResponse.data.updates.updatedRange}\n`);

  // Step 7: List files to confirm Drive access
  console.log("7. Listing spreadsheets owned by service account...");
  const fileList = await drive.files.list({
    q: "mimeType='application/vnd.google-apps.spreadsheet'",
    fields: 'files(id, name, createdTime)',
    pageSize: 5,
  });
  console.log(`   ✓ Found ${fileList.data.files.length} spreadsheet(s):`);
  fileList.data.files.forEach(f => {
    console.log(`     - ${f.name} (${f.id})`);
  });
  console.log();

  // Step 8: Delete the test spreadsheet
  console.log("8. Cleaning up - deleting test spreadsheet...");
  await drive.files.delete({ fileId: spreadsheetId });
  console.log("   ✓ Test spreadsheet deleted\n");

  console.log("=== All tests passed! ===");
  console.log("\nSummary:");
  console.log("  ✓ Authentication: OK");
  console.log("  ✓ Create spreadsheet: OK");
  console.log("  ✓ Write data: OK");
  console.log("  ✓ Read data: OK");
  console.log("  ✓ Append data: OK");
  console.log("  ✓ Drive file listing: OK");
  console.log("  ✓ Delete spreadsheet: OK");
  console.log("\nThe service account can fully access and edit Google Sheets via API.");
}

testSheetsAPI().catch(err => {
  console.error("\n✗ ERROR:", err.message);
  if (err.response) {
    console.error("  Status:", err.response.status);
    console.error("  Data:", JSON.stringify(err.response.data, null, 2));
  }
  process.exit(1);
});
