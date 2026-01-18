const ICS_URL =
  "https://calendar.google.com/calendar/ical/zh-tw.taiwan%23holiday%40group.v.calendar.google.com/public/basic.ics";

async function fetchHolidays() {
  const response = await fetch(ICS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
  }

  const icsText = await response.text();
  const holidays = new Map();
  const eventBlocks = icsText.split("BEGIN:VEVENT");

  for (const block of eventBlocks.slice(1)) {
    const summary = block.match(/SUMMARY:(.+)/)?.[1]?.trim();
    const dtstart = block.match(/DTSTART(?:;VALUE=DATE)?:(\d{8})/)?.[1];

    if (summary && dtstart) {
      const date = `${dtstart.slice(0, 4)}-${dtstart.slice(4, 6)}-${dtstart.slice(6, 8)}`;
      if (holidays.has(date)) {
        holidays.set(date, [...holidays.get(date), summary]);
      } else {
        holidays.set(date, [summary]);
      }
    }
  }

  return holidays;
}

async function isHoliday(dateStr) {
  const holidays = await fetchHolidays();
  const names = holidays.get(dateStr);
  return {
    isHoliday: !!names,
    date: dateStr,
    names: names || [],
  };
}

// CLI usage: node is-holiday.js 2026-01-01
const dateArg = process.argv[2];

if (!dateArg) {
  console.log("Usage: node is-holiday.js <YYYY-MM-DD>");
  console.log("Example: node is-holiday.js 2026-01-01");
  process.exit(1);
}

if (!/^\d{4}-\d{2}-\d{2}$/.test(dateArg)) {
  console.error("Error: Date must be in YYYY-MM-DD format");
  process.exit(1);
}

isHoliday(dateArg).then((result) => {
  if (result.isHoliday) {
    console.log(`${result.date} is a holiday: ${result.names.join(", ")}`);
  } else {
    console.log(`${result.date} is not a holiday`);
  }
});
