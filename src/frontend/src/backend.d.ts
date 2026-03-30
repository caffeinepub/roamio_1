import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface City {
    id: bigint;
    country: string;
    food: string;
    name: string;
    bestTime: string;
    tips: string;
    description: string;
    highlights: string;
}
export interface Hotel {
    id: bigint;
    country: string;
    city: string;
    pricePerNight: bigint;
    name: string;
    description: string;
    amenities: string;
    imageUrl: string;
    rating: string;
}
export interface Notification {
    id: bigint;
    userId: string;
    isRead: boolean;
    message: string;
    timestamp: bigint;
}
export interface Booking {
    id: bigint;
    status: string;
    dateTo: string;
    userId: string;
    bookingType: string;
    dateFrom: string;
}
export interface Transport {
    id: bigint;
    duration: string;
    provider: string;
    departureTime: string;
    toCity: string;
    fromCity: string;
    transportType: string;
    price: bigint;
}
export interface Restaurant {
    id: bigint;
    mustTry: string;
    country: string;
    city: string;
    name: string;
    description: string;
    priceRange: string;
    cuisine: string;
}
export interface Guide {
    id: bigint;
    bio: string;
    country: string;
    city: string;
    name: string;
    languages: string;
    pricePerDay: bigint;
    specialties: string;
    rating: string;
    phone: string;
}
export interface UserProfile {
    name: string;
}
export interface Review {
    id: bigint;
    userId: string;
    comment: string;
    timestamp: bigint;
    targetType: string;
    rating: bigint;
    targetId: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(booking: Booking): Promise<bigint>;
    createCity(city: City): Promise<bigint>;
    createGuide(guide: Guide): Promise<bigint>;
    createHotel(hotel: Hotel): Promise<bigint>;
    createNotification(notification: Notification): Promise<bigint>;
    createRestaurant(restaurant: Restaurant): Promise<bigint>;
    createReview(targetType: string, newReview: Review): Promise<bigint>;
    createTransport(transport: Transport): Promise<bigint>;
    deleteBooking(bookingId: bigint): Promise<void>;
    deleteNotification(notificationId: bigint): Promise<void>;
    filterHotelsByLocation(city: string, country: string): Promise<Array<bigint>>;
    getAllHotels(): Promise<Array<Hotel>>;
    getAllNotificationsForUser(userId: string): Promise<Array<Notification>>;
    getAllReviewsForHotel(hotelId: bigint): Promise<Array<Review>>;
    getBooking(id: bigint): Promise<Booking>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCity(id: bigint): Promise<City>;
    getCurrentTime(): Promise<bigint>;
    getGuide(id: bigint): Promise<Guide>;
    getHotel(id: bigint): Promise<Hotel>;
    getHotelRecommendationsForUser(userId: string): Promise<Array<Hotel>>;
    getRestaurant(id: bigint): Promise<Restaurant>;
    getReview(id: bigint): Promise<Review>;
    getTransport(id: bigint): Promise<Transport>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeWithSeedData(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    markNotificationAsRead(notificationId: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchHotelsByPriceRange(minPrice: bigint, maxPrice: bigint): Promise<Array<Hotel>>;
    searchHotelsByText(searchTerm: string): Promise<Array<bigint>>;
    updateBookingStatus(bookingId: bigint, status: string): Promise<void>;
    updateHotelPricing(hotelId: bigint, newPrice: bigint): Promise<void>;
}
