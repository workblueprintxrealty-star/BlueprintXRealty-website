/** Sends one sample lead alert through lib/notify.ts. Run: npx tsx --env-file=.env.local scripts/test-lead-email.ts */
import { notifyNewLead } from "../lib/notify";

const realError = console.error;
let failed = false;
console.error = (...a: unknown[]) => {
  failed = true;
  realError(...a);
};

async function main() {
await notifyNewLead({
  source: "site-visit",
  name: "TEST (please ignore)",
  phone: "+91 98200 00000",
  email: null,
  project: "Trump Tower Mumbai",
  message: "This is a test alert from the website setup.",
  page: "/projects/trump-tower-mumbai",
  details: { date: "Sat, 13 Dec", slot: "11:00 am" },
});
console.log(failed ? "FAILED" : "SENT");
}
main();
