const ICS_URL =
  "https://calendar.google.com/calendar/ical/zh-tw.taiwan%23holiday%40group.v.calendar.google.com/public/basic.ics";

async function fetchHolidays() {
  console.log("Fetching Taiwan holidays from Google Calendar...");
  console.log();

  const response = await fetch(ICS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
  }

  const icsText = await response.text();
  const events = parseICS(icsText);

  console.log(`Found ${events.length} holidays:`);
  console.log();

  // Sort by date and display
  events
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((event) => {
      console.log(`${event.date}  ${event.summary}`);
    });
}

function parseICS(icsText) {
  const events = [];
  const eventBlocks = icsText.split("BEGIN:VEVENT");

  for (const block of eventBlocks.slice(1)) {
    const summary = block.match(/SUMMARY:(.+)/)?.[1]?.trim();
    const dtstart = block.match(/DTSTART(?:;VALUE=DATE)?:(\d{8})/)?.[1];

    if (summary && dtstart) {
      const date = `${dtstart.slice(0, 4)}-${dtstart.slice(4, 6)}-${dtstart.slice(6, 8)}`;
      events.push({ date, summary });
    }
  }

  return events;
}

fetchHolidays().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
