
import { describe, it, expect } from 'vitest';
import { isSlotAvailable } from './booking';

describe('Provera dostupnosti termina', () => {
  const reservations = [
    {
      employeeId: 1,
      date: '2026-12-02',
      time: '10:00',
      status: 'confirmed'
    }
  ];

  it('odbija termin koji je već rezervisan kod iste zaposlene', () => {
    expect(
      isSlotAvailable(reservations, 1, '2026-12-02', '10:00')
    ).toBe(false);
  });

  it('dozvoljava termin kod druge zaposlene', () => {
    expect(
      isSlotAvailable(reservations, 2, '2026-12-02', '10:00')
    ).toBe(true);
  });

  it('dozvoljava termin koji još nije rezervisan', () => {
    expect(
      isSlotAvailable(reservations, 1, '2026-12-02', '11:00')
    ).toBe(true);
  });
    it('otkazana rezervacija više ne zauzima termin', () => {
    const cancelledReservations = [
      {
        employeeId: 1,
        date: '2026-12-02',
        time: '10:00',
        status: 'cancelled'
      }
    ];

    expect(
      isSlotAvailable(
        cancelledReservations,
        1,
        '2026-12-02',
        '10:00'
      )
    ).toBe(true);
  });
  it('odbija rezervaciju van radnog vremena salona', () => {
  expect(
    isSlotAvailable(
      [],
      1,
      '2026-12-02',
      '19:00'
    )
  ).toBe(false);
});
});

