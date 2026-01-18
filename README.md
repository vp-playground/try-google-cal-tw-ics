# try-google-cal-tw-ics

Fetch and display Taiwan public holidays from Google Calendar ICS.

## Usage

### List all holidays

```bash
npm start
```

Outputs holidays in `YYYY-MM-DD  Holiday Name` format, sorted by date.

### Check if a date is a holiday

```bash
node is-holiday.js <YYYY-MM-DD>
```

Example:

```bash
node is-holiday.js 2026-01-01
# Output: 2026-01-01 is a holiday: 中華民國開國紀念日/元旦

node is-holiday.js 2026-01-02
# Output: 2026-01-02 is not a holiday
```

## Example Code

```js
const ICS_URL =
  "https://calendar.google.com/calendar/ical/zh-tw.taiwan%23holiday%40group.v.calendar.google.com/public/basic.ics";

async function fetchHolidays() {
  const response = await fetch(ICS_URL);
  const icsText = await response.text();
  const holidays = new Map();

  for (const block of icsText.split("BEGIN:VEVENT").slice(1)) {
    const summary = block.match(/SUMMARY:(.+)/)?.[1]?.trim();
    const dtstart = block.match(/DTSTART(?:;VALUE=DATE)?:(\d{8})/)?.[1];
    if (summary && dtstart) {
      const date = `${dtstart.slice(0, 4)}-${dtstart.slice(4, 6)}-${dtstart.slice(6, 8)}`;
      holidays.set(date, [...(holidays.get(date) || []), summary]);
    }
  }
  return holidays;
}

// Usage
const holidays = await fetchHolidays();
const names = holidays.get("2026-01-01");
console.log(names ? `Holiday: ${names.join(", ")}` : "Not a holiday");
```

## GitHub Action

The workflow automatically fetches holidays on every push. You can also trigger it manually via `workflow_dispatch`.

## Data Source

[Google Calendar - Taiwan Holidays](https://calendar.google.com/calendar/ical/zh-tw.taiwan%23holiday%40group.v.calendar.google.com/public/basic.ics)

## License

[MIT](LICENSE)
