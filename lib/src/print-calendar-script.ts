import { calendar, printCalendar } from './index.js';

async function main() {
  await printCalendar(calendar);
}

main().catch(console.error);
