import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Booking,
  City,
  Guide,
  Hotel,
  Notification,
  Restaurant,
  Review,
  Transport,
} from "../backend";
import { useActor } from "./useActor";

export function useInitSeedData() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["seed_init"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.initializeWithSeedData();
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useAllHotels() {
  const { actor, isFetching } = useActor();
  return useQuery<Hotel[]>({
    queryKey: ["hotels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllHotels();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCities() {
  const { actor, isFetching } = useActor();
  return useQuery<City[]>({
    queryKey: ["cities"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCities();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGuides() {
  const { actor, isFetching } = useActor();
  return useQuery<Guide[]>({
    queryKey: ["guides"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGuides();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransports() {
  const { actor, isFetching } = useActor();
  return useQuery<Transport[]>({
    queryKey: ["transports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTransports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRestaurants() {
  const { actor, isFetching } = useActor();
  return useQuery<Restaurant[]>({
    queryKey: ["restaurants"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRestaurants();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useNotifications(userId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Notification[]>({
    queryKey: ["notifications", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getAllNotificationsForUser(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useHotelReviews(hotelId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Review[]>({
    queryKey: ["reviews", hotelId?.toString()],
    queryFn: async () => {
      if (!actor || hotelId === null) return [];
      return actor.getAllReviewsForHotel(hotelId);
    },
    enabled: !!actor && !isFetching && hotelId !== null,
  });
}

export function useCreateBooking() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (booking: Booking) => {
      if (!actor) throw new Error("No actor");
      return actor.createBooking(booking);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useGetBookings(bookingIds: bigint[]) {
  const { actor, isFetching } = useActor();
  return useQuery<Booking[]>({
    queryKey: ["bookings", bookingIds.map((b) => b.toString()).join(",")],
    queryFn: async () => {
      if (!actor) return [];
      const results = await Promise.all(
        bookingIds.map((id) => actor.getBooking(id).catch(() => null)),
      );
      return results.filter((b): b is Booking => b !== null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCancelBooking() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.updateBookingStatus(bookingId, "cancelled");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useMarkNotificationRead() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (notificationId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.markNotificationAsRead(notificationId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

export function useCreateReview() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      targetType,
      review,
    }: { targetType: string; review: Review }) => {
      if (!actor) throw new Error("No actor");
      return actor.createReview(targetType, review);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}
