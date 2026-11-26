const day = 86_400_000;
const shanghai = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
});
const isoDate = date => new Date(date).toISOString().slice(0, 10);

function mondayOf(date) {
  return date - ((new Date(date).getUTCDay() + 6) % 7) * day;
}

function formatDate(timestamp, includeYear) {
  const date = new Date(timestamp);
  const year = includeYear ? date.getUTCFullYear() + ' 年 ' : '';
  return year + (date.getUTCMonth() + 1) + ' 月 ' + date.getUTCDate() + ' 日';
}

export function completedWeeks(entries, now = new Date()) {
  const today = Object.fromEntries(shanghai.formatToParts(now).map(({type, value}) => [type, value]));
  const currentMonday = mondayOf(Date.parse(today.year + '-' + today.month + '-' + today.day));
  const groups = new Map();
  for (const entry of entries) {
    const monday = mondayOf(Date.parse(entry.date));
    if (monday >= currentMonday) continue;
    if (!groups.has(monday)) groups.set(monday, []);
    groups.get(monday).push(entry);
  }
  return [...groups.keys()].sort((a, b) => b - a).map(monday => {
    const sunday = monday + 6 * day;
    const crossesYear = isoDate(monday).slice(0, 4) !== isoDate(sunday).slice(0, 4);
    const olderYear = isoDate(monday).slice(0, 4) !== today.year;
    return {
      label: formatDate(monday, crossesYear || olderYear) + ' – ' + formatDate(sunday, crossesYear),
      entries: groups.get(monday)
    };
  });
}
