import { weekDates, weekdayIndex } from '../src/domain/week';

test('a semana começa à segunda e acaba ao domingo', () => {
  expect(weekdayIndex(new Date(2026, 11, 21))).toBe(0);
  expect(weekdayIndex(new Date(2026, 11, 27))).toBe(6);
});

test('um domingo de janeiro ainda pertence à semana que começou em dezembro', () => {
  const dates = weekDates(new Date(2027, 0, 3, 12));
  expect(dates).toHaveLength(7);
  expect(dates[0]).toEqual(new Date(2026, 11, 28));
  expect(dates[6]).toEqual(new Date(2027, 0, 3));
});
