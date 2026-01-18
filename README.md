# try-google-cal-tw-ics

Fetch and display Taiwan public holidays from Google Calendar ICS.

## Usage

```bash
npm start
```

## Output

The script fetches the ICS file and outputs holidays in `YYYY-MM-DD  Holiday Name` format, sorted by date.

## GitHub Action

The workflow automatically fetches holidays on every push. You can also trigger it manually via `workflow_dispatch`.

## Data Source

[Google Calendar - Taiwan Holidays](https://calendar.google.com/calendar/ical/zh-tw.taiwan%23holiday%40group.v.calendar.google.com/public/basic.ics)

## License

[MIT](LICENSE)
