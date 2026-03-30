const STORAGE_KEY = (userId: string) => `roamio_bookings_${userId}`;

export function saveBookingId(userId: string, bookingId: bigint): void {
  try {
    const existing = getBookingIds(userId);
    if (!existing.includes(bookingId)) {
      const updated = [...existing, bookingId];
      localStorage.setItem(
        STORAGE_KEY(userId),
        JSON.stringify(updated.map(String)),
      );
    }
  } catch {
    // ignore storage errors
  }
}

export function getBookingIds(userId: string): bigint[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY(userId));
    if (!stored) return [];
    const arr = JSON.parse(stored) as string[];
    return arr.map((s) => BigInt(s));
  } catch {
    return [];
  }
}

export function removeBookingId(userId: string, bookingId: bigint): void {
  try {
    const existing = getBookingIds(userId);
    const updated = existing.filter((id) => id !== bookingId);
    localStorage.setItem(
      STORAGE_KEY(userId),
      JSON.stringify(updated.map(String)),
    );
  } catch {
    // ignore
  }
}
