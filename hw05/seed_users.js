const { writeFile } = require("node:fs/promises");
const path = require("node:path");
const { EOL } = require("node:os");

const API_URL = "http://localhost:3000/api/register";
const USER_COUNT = 100;
const PASSWORD = "Test1234!";
const CSV_PATH = path.join(__dirname, "users.csv");

async function main() {
  const users = [];

  for (let i = 1; i <= USER_COUNT; i += 1) {
    const user = {
      name: `Performance User ${i}`,
      email: `perf_user_${i}@eshop.com`,
      password: PASSWORD,
    };

    let response;
    try {
      response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
    } catch (error) {
      throw new Error(
        `Request failed for ${user.email} after ${users.length} successful registrations: ${error.message}`,
      );
    }

    const responseBody = await response.text();
    if (response.status !== 200) {
      throw new Error(
        `Registration failed for ${user.email} with HTTP ${response.status} after ${users.length} successful registrations: ${responseBody}`,
      );
    }

    users.push(user);
    console.log(`[${i}/${USER_COUNT}] Registered ${user.email}`);
  }

  const csv = [
    "email,password",
    ...users.map(({ email, password }) => `${email},${password}`),
    "",
  ].join(EOL);

  await writeFile(CSV_PATH, csv, "utf8");
  console.log(`Wrote ${users.length} accounts to ${CSV_PATH}`);
}

main().catch((error) => {
  console.error(`Seeding stopped: ${error.message}`);
  process.exitCode = 1;
});
