// A semana da app vai de segunda (0) a domingo (6), ao contrário do getDay() do JavaScript.
export function weekdayIndex(date: Date) {
  return (date.getDay() + 6) % 7;
}

export function weekDates(today = new Date()) {
  const monday = today.getDate() - weekdayIndex(today);
  return Array.from(
    { length: 7 },
    (_, day) => new Date(today.getFullYear(), today.getMonth(), monday + day),
  );
}

// Identifica a semana, para saber quando a lista de compras deve recomeçar do zero.
export function weekKey(today = new Date()) {
  return weekDates(today)[0].toDateString();
}
