import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Set "mo:core/Set";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Map "mo:core/Map";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";


// Persistent fields get new default value (Map with size zero) if not yet initialized (i.e. newly added persistent field).

actor {
  ///////////////////
  // Mixin Set-Up //
  /////////////////
  // Set up authorization system for persistent data.
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  /////////////////
  // Types //
  ////////////
  type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  module BookingStatus {
    public func toText(status : BookingStatus) : Text {
      switch (status) {
        case (#pending) { "pending" };
        case (#confirmed) { "confirmed" };
        case (#cancelled) { "cancelled" };
      };
    };

    public func fromText(text : Text) : ?BookingStatus {
      switch (text) {
        case ("pending") { ?#pending };
        case ("confirmed") { ?#confirmed };
        case ("cancelled") { ?#cancelled };
        case (_) { null };
      };
    };
  };

  type Booking = {
    id : Nat;
    bookingType : Text;
    userId : Text;
    dateFrom : Text;
    dateTo : Text;
    status : Text;
  };

  module Booking {
    public func compare(booking1 : Booking, booking2 : Booking) : Order.Order {
      Nat.compare(booking1.id, booking2.id);
    };
  };

  type Hotel = {
    id : Nat;
    name : Text;
    city : Text;
    country : Text;
    description : Text;
    pricePerNight : Nat;
    rating : Text;
    amenities : Text;
    imageUrl : Text;
  };

  module Hotel {
    public func compare(hotel1 : Hotel, hotel2 : Hotel) : Order.Order {
      Nat.compare(hotel1.id, hotel2.id);
    };
  };

  type City = {
    id : Nat;
    name : Text;
    country : Text;
    description : Text;
    highlights : Text;
    bestTime : Text;
    tips : Text;
    food : Text;
  };

  module City {
    public func compare(city1 : City, city2 : City) : Order.Order {
      Nat.compare(city1.id, city2.id);
    };
  };

  type Guide = {
    id : Nat;
    name : Text;
    languages : Text;
    specialties : Text;
    city : Text;
    country : Text;
    bio : Text;
    phone : Text;
    rating : Text;
    pricePerDay : Nat;
  };

  module Guide {
    public func compare(guide1 : Guide, guide2 : Guide) : Order.Order {
      Nat.compare(guide1.id, guide2.id);
    };
  };

  type Transport = {
    id : Nat;
    transportType : Text;
    fromCity : Text;
    toCity : Text;
    provider : Text;
    price : Nat;
    duration : Text;
    departureTime : Text;
  };

  module Transport {
    public func compare(transport1 : Transport, transport2 : Transport) : Order.Order {
      Nat.compare(transport1.id, transport2.id);
    };
  };

  type Review = {
    id : Nat;
    targetType : Text;
    targetId : Nat;
    userId : Text;
    rating : Nat;
    comment : Text;
    timestamp : Int;
  };

  module Review {
    public func compare(review1 : Review, review2 : Review) : Order.Order {
      Nat.compare(review1.id, review2.id);
    };
  };

  type Notification = {
    id : Nat;
    userId : Text;
    message : Text;
    timestamp : Int;
    isRead : Bool;
  };

  module Notification {
    public func compare(notification1 : Notification, notification2 : Notification) : Order.Order {
      Nat.compare(notification1.id, notification2.id);
    };
  };

  public type UserProfile = {
    name : Text;
  };

  /////////////////
  // Persistent State //
  /////////////
  let hotels = Map.empty<Nat, Hotel>();
  let cities = Map.empty<Nat, City>();
  let guides = Map.empty<Nat, Guide>();
  let transports = Map.empty<Nat, Transport>();
  let bookings = Map.empty<Nat, Booking>();
  let reviews = Map.empty<Nat, Review>();
  let notifications = Map.empty<Nat, Notification>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let restaurants = Map.empty<Nat, Restaurant>();

  // Model for new entity
  type Restaurant = {
    id : Nat;
    name : Text;
    city : Text;
    country : Text;
    cuisine : Text;
    priceRange : Text;
    description : Text;
    mustTry : Text;
  };

  module Restaurant {
    public func compare(restaurant1 : Restaurant, restaurant2 : Restaurant) : Order.Order {
      Nat.compare(restaurant1.id, restaurant2.id);
    };
  };

  /////////////////
  // User Profile Management //
  /////////////
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  /////////////////
  // CRUD Operations //
  /////////////
  //;;;;;;;;;;;;;
  // CREATE  ;
  //;;;;;;;;;;
  public shared ({ caller }) func createHotel(hotel : Hotel) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create hotels");
    };
    hotels.add(hotel.id, hotel);
    hotel.id;
  };

  public shared ({ caller }) func createBooking(booking : Booking) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };
    bookings.add(booking.id, booking);
    booking.id;
  };

  public shared ({ caller }) func createCity(city : City) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create cities");
    };
    cities.add(city.id, city);
    city.id;
  };

  public shared ({ caller }) func createGuide(guide : Guide) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create guides");
    };
    guides.add(guide.id, guide);
    guide.id;
  };

  public shared ({ caller }) func createTransport(transport : Transport) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create transport");
    };
    transports.add(transport.id, transport);
    transport.id;
  };

  public shared ({ caller }) func createReview(targetType : Text, newReview : Review) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create reviews");
    };
    let review = {
      newReview with
      timestamp = Time.now();
      targetType;
    };
    reviews.add(review.id, review);
    review.id;
  };

  public shared ({ caller }) func createRestaurant(restaurant : Restaurant) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can create restaurants");
    };
    restaurants.add(restaurant.id, restaurant);
    restaurant.id;
  };

  //;;;;;;;;;;
  // RETRIEVE ;
  //;;;;;;;;;;
  public query ({ caller }) func getHotel(id : Nat) : async Hotel {
    switch (hotels.get(id)) {
      case (null) { Runtime.trap("Hotel not found") };
      case (?hotel) { hotel };
    };
  };

  public query ({ caller }) func getBooking(id : Nat) : async Booking {
    switch (bookings.get(id)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) { booking };
    };
  };

  public query ({ caller }) func getCity(id : Nat) : async City {
    switch (cities.get(id)) {
      case (null) { Runtime.trap("City not found") };
      case (?city) { city };
    };
  };

  public query ({ caller }) func getGuide(id : Nat) : async Guide {
    switch (guides.get(id)) {
      case (null) { Runtime.trap("Guide not found") };
      case (?guide) { guide };
    };
  };

  public query ({ caller }) func getTransport(id : Nat) : async Transport {
    switch (transports.get(id)) {
      case (null) { Runtime.trap("Transport not found") };
      case (?transport) { transport };
    };
  };

  public query ({ caller }) func getReview(id : Nat) : async Review {
    switch (reviews.get(id)) {
      case (null) { Runtime.trap("Review not found") };
      case (?review) { review };
    };
  };

  public query ({ caller }) func getRestaurant(id : Nat) : async Restaurant {
    switch (findRestaurant(id)) {
      case (null) { Runtime.trap("Restaurant not found") };
      case (?restaurant) { restaurant };
    };
  };

  func findRestaurant(id : Nat) : ?Restaurant {
    restaurants.get(id);
  };

  //;;;;;;;;;;
  // UPDATE ;
  //;;;;;;;;;
  public shared ({ caller }) func updateBookingStatus(bookingId : Nat, status : Text) : async () {
    let existingBooking = switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) { booking };
    };
    if (caller != Principal.fromText(existingBooking.userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only booking owner or admin can update status");
    };
    let updatedBooking = { existingBooking with status };
    bookings.add(bookingId, updatedBooking);
  };

  public shared ({ caller }) func updateHotelPricing(hotelId : Nat, newPrice : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update hotel pricing");
    };
    let existingHotel = switch (hotels.get(hotelId)) {
      case (null) { Runtime.trap("Hotel not found") };
      case (?hotel) { hotel };
    };

    let updatedHotel = { existingHotel with pricePerNight = newPrice };
    hotels.add(hotelId, updatedHotel);
  };

  public shared ({ caller }) func markNotificationAsRead(notificationId : Nat) : async () {
    let existingNotification = switch (notifications.get(notificationId)) {
      case (null) { Runtime.trap("Notification not found") };
      case (?notification) { notification };
    };
    if (caller != Principal.fromText(existingNotification.userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only notification owner or admin can mark as read");
    };
    let updatedNotification = { existingNotification with isRead = true };
    notifications.add(notificationId, updatedNotification);
  };

  //;;;;;;;;;;
  // DELETE ;
  //;;;;;;;;;
  public shared ({ caller }) func deleteBooking(bookingId : Nat) : async () {
    switch (bookings.get(bookingId)) {
      case (null) {
        Runtime.trap("Booking not found");
      };
      case (?existingBooking) {
        if (caller != Principal.fromText(existingBooking.userId) and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only booking owner or admin can delete booking");
        };
      };
    };
    bookings.remove(bookingId);
  };

  public shared ({ caller }) func deleteNotification(notificationId : Nat) : async () {
    switch (notifications.get(notificationId)) {
      case (null) {
        Runtime.trap("Notification not found");
      };
      case (?existingNotification) {
        if (caller != Principal.fromText(existingNotification.userId) and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only notification owner or admin can delete notification");
        };
      };
    };
    notifications.remove(notificationId);
  };

  public query ({ caller }) func getHotelRecommendationsForUser(userId : Text) : async [Hotel] {
    // Find all bookings for this user
    let userBookings = bookings.values().toArray().filter(func(booking) { booking.userId == userId });
    let hotelBookings = userBookings.filter(
      func(booking) {
        let targetHotelId = findHotelByBookingType(booking.bookingType);
        switch (targetHotelId) {
          case (?hotelId) { booking.id == hotelId };
          case (null) { false };
        };
      }
    );

    let visitedCities = Set.empty<Text>();
    for (booking in hotelBookings.values()) {
      switch (hotels.get(booking.id)) {
        case (?hotel) {
          visitedCities.add(hotel.city);
        };
        case (null) {};
      };
    };

    hotels.values().toArray().filter(
      func(hotel) { not visitedCities.contains(hotel.city) }
    );
  };

  func findHotelByBookingType(bookingType : Text) : ?Nat {
    switch (findHotelByName(bookingType)) {
      case (?(_, hotel)) { ?hotel.id };
      case (null) { null };
    };
  };

  /////////////////
  // Helper Functions //
  /////////////
  func findHotelByName(searchName : Text) : ?(Nat, Hotel) {
    for ((id, hotel) in hotels.entries()) {
      if (Text.equal(hotel.name, searchName)) {
        return ?(id, hotel);
      };
    };
    null;
  };

  public query ({ caller }) func getAllHotels() : async [Hotel] {
    hotels.values().toArray().sort();
  };

  public query ({ caller }) func getAllCities() : async [City] {
    cities.values().toArray().sort();
  };

  public query ({ caller }) func getAllGuides() : async [Guide] {
    guides.values().toArray().sort();
  };

  public query ({ caller }) func getAllTransports() : async [Transport] {
    transports.values().toArray().sort();
  };

  public query ({ caller }) func getAllRestaurants() : async [Restaurant] {
    restaurants.values().toArray().sort();
  };

  public query ({ caller }) func getAllReviewsForHotel(hotelId : Nat) : async [Review] {
    reviews.values().toArray().filter(
      func(review) { review.targetType == "hotel" and review.targetId == hotelId }
    );
  };

  public query ({ caller }) func searchHotelsByPriceRange(minPrice : Nat, maxPrice : Nat) : async [Hotel] {
    hotels.values().toArray().filter(
      func(hotel) { hotel.pricePerNight >= minPrice and hotel.pricePerNight <= maxPrice }
    );
  };

  public shared ({ caller }) func createNotification(notification : Notification) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create notifications");
    };
    notifications.add(notification.id, notification);
    notification.id;
  };

  public query ({ caller }) func getAllNotificationsForUser(userId : Text) : async [Notification] {
    notifications.values().toArray().filter(
      func(notification) { notification.userId == userId }
    );
  };

  public query ({ caller }) func searchHotelsByText(searchTerm : Text) : async [Nat] {
    let results = List.empty<Nat>();
    for ((id, hotel) in hotels.entries()) {
      if (hotel.name.contains(#text searchTerm)) {
        results.add(id);
      };
    };
    results.toArray();
  };

  public query ({ caller }) func filterHotelsByLocation(city : Text, country : Text) : async [Nat] {
    let results = List.empty<Nat>();
    for ((id, hotel) in hotels.entries()) {
      if (Text.equal(hotel.city, city) and Text.equal(hotel.country, country)) {
        results.add(id);
      };
    };
    results.toArray();
  };

  /////////////////
  // Seed Data //
  /////////////
  public type SeedData = {
    hotels : [Hotel];
    cities : [City];
    guides : [Guide];
    transports : [Transport];
    restaurants : [Restaurant];
    reviews : [Review];
  };

  func getSeedData() : SeedData {
    let seedHotels : [Hotel] = [
      {
        id = 1;
        name = "PariSands Hotel";
        city = "Paris";
        country = "France";
        description = "Luxury hotel near Eiffel Tower";
        pricePerNight = 200;
        rating = "4.8";
        amenities = "Wifi, pool, restaurant";
        imageUrl = "parisands.jpg";
      },
      {
        id = 2;
        name = "Tokyo Tower Suites";
        city = "Tokyo";
        country = "Japan";
        description = "Modern hotel in Shibuya";
        pricePerNight = 180;
        rating = "4.7";
        amenities = "Wifi, spa, city views";
        imageUrl = "tokyosuites.jpg";
      },
      {
        id = 3;
        name = "Cape Town Breeze";
        city = "Cape Town";
        country = "South Africa";
        description = "Beachfront hotel";
        pricePerNight = 150;
        rating = "4.5";
        amenities = "Pool, restaurant";
        imageUrl = "capebreeze.jpg";
      },
      {
        id = 4;
        name = "NYC Central";
        city = "New York";
        country = "USA";
        description = "Downtown Manhattan hotel";
        pricePerNight = 220;
        rating = "4.6";
        amenities = "Wifi, gym, bar";
        imageUrl = "nyccentral.jpg";
      },
      {
        id = 5;
        name = "Nairobi Safari Lodge";
        city = "Nairobi";
        country = "Kenya";
        description = "Luxurious safari lodge";
        pricePerNight = 250;
        rating = "4.9";
        amenities = "Safari tours, pool, spa";
        imageUrl = "nairobi_lodge.jpg";
      },
    ];

    let seedCities : [City] = [
      {
        id = 1;
        name = "Paris";
        country = "France";
        description = "City of lights and romance";
        highlights = "Eiffel Tower, Louvre";
        bestTime = "Spring";
        tips = "Walk along the river";
        food = "Croissants";
      },
      {
        id = 2;
        name = "Tokyo";
        country = "Japan";
        description = "Vibrant city";
        highlights = "Shibuya, temples";
        bestTime = "Spring";
        tips = "Try sushi";
        food = "Sushi";
      },
      {
        id = 3;
        name = "Cape Town";
        country = "South Africa";
        description = "Coastal city";
        highlights = "Table Mountain, beaches";
        bestTime = "Summer";
        tips = "Try surfing";
        food = "Braai";
      },
      {
        id = 4;
        name = "New York";
        country = "USA";
        description = "Big Apple";
        highlights = "Times Square, Broadway";
        bestTime = "Fall";
        tips = "See a show";
        food = "Bagels";
      },
      {
        id = 5;
        name = "Nairobi";
        country = "Kenya";
        description = "Gateway to safaris";
        highlights = "Safari parks, culture";
        bestTime = "Winter";
        tips = "Go on a safari";
        food = "Nyama choma";
      },
    ];

    let seedGuides : [Guide] = [
      {
        id = 1;
        name = "Pierre Dubois";
        languages = "French, English";
        specialties = "History, museums";
        city = "Paris";
        country = "France";
        bio = "Expert in Parisian culture";
        phone = "1234567890";
        rating = "4.9";
        pricePerDay = 100;
      },
      {
        id = 2;
        name = "Satoshi Nakamoto";
        languages = "Japanese, English";
        specialties = "Culture, food tours";
        city = "Tokyo";
        country = "Japan";
        bio = "Local foodie and culture guide";
        phone = "9876543210";
        rating = "4.8";
        pricePerDay = 80;
      },
      {
        id = 3;
        name = "Sipho Nkosi";
        languages = "English, Afrikaans";
        specialties = "Sightseeing, wine tours";
        city = "Cape Town";
        country = "South Africa";
        bio = "Experienced tour guide";
        phone = "5551234567";
        rating = "4.7";
        pricePerDay = 70;
      },
      {
        id = 4;
        name = "Jessica Smith";
        languages = "English, Spanish";
        specialties = "Broadway, museums";
        city = "New York";
        country = "USA";
        bio = "NYC native guide";
        phone = "2125551234";
        rating = "4.9";
        pricePerDay = 90;
      },
      {
        id = 5;
        name = "Samuel Otieno";
        languages = "English, Swahili";
        specialties = "Safari, local culture";
        city = "Nairobi";
        country = "Kenya";
        bio = "Safari and wildlife expert";
        phone = "0115556789";
        rating = "4.7";
        pricePerDay = 110;
      },
    ];

    let seedTransports : [Transport] = [
      {
        id = 1;
        transportType = "Flight";
        fromCity = "Paris";
        toCity = "Tokyo";
        provider = "Air France";
        price = 800;
        duration = "12h";
        departureTime = "2024-08-01 10:00";
      },
      {
        id = 2;
        transportType = "Train";
        fromCity = "Tokyo";
        toCity = "Kyoto";
        provider = "Shinkansen";
        price = 120;
        duration = "2h";
        departureTime = "2024-08-02 09:00";
      },
      {
        id = 3;
        transportType = "Flight";
        fromCity = "NYC";
        toCity = "Cape Town";
        provider = "Delta";
        price = 900;
        duration = "15h";
        departureTime = "2024-08-03 08:00";
      },
      {
        id = 4;
        transportType = "Safari Tour";
        fromCity = "Nairobi";
        toCity = "Nakuru";
        provider = "Safari Express";
        price = 200;
        duration = "7d";
        departureTime = "2024-08-10 07:00";
      },
      {
        id = 5;
        transportType = "Boat";
        fromCity = "Cape Town";
        toCity = "Robben Island";
        provider = "Island Ferry";
        price = 50;
        duration = "1h";
        departureTime = "2024-08-01 12:00";
      },
    ];

    let seedReviews : [Review] = [
      {
        id = 1;
        targetType = "hotel";
        targetId = 1;
        userId = "user1";
        rating = 5;
        comment = "Fantastic hotel in Paris!";
        timestamp = 1719673639275000000;
      },
      {
        id = 2;
        targetType = "hotel";
        targetId = 3;
        userId = "user2";
        rating = 4;
        comment = "Great beach access and view";
        timestamp = 1719673639275000000;
      },
      {
        id = 3;
        targetType = "city";
        targetId = 1;
        userId = "user3";
        rating = 4;
        comment = "Superb destination, loved the food";
        timestamp = 1719673639275000000;
      },
      {
        id = 4;
        targetType = "city";
        targetId = 5;
        userId = "user4";
        rating = 5;
        comment = "Best safari I've ever experienced!";
        timestamp = 1719673639275000000;
      },
      {
        id = 5;
        targetType = "hotel";
        targetId = 4;
        userId = "user5";
        rating = 5;
        comment = "Perfect location in NYC!";
        timestamp = 1719673639275000000;
      },
    ];


    let seedRestaurants : [Restaurant] = [
      {
        id = 1;
        name = "Le Jules Verne";
        city = "Paris";
        country = "France";
        cuisine = "French Fine Dining";
        priceRange = "$$$";
        description = "Michelin-starred restaurant inside the Eiffel Tower with breathtaking views";
        mustTry = "Lobster Bisque,Foie Gras,Beef Tenderloin,Chocolate Soufflé";
      },
      {
        id = 2;
        name = "Café de Flore";
        city = "Paris";
        country = "France";
        cuisine = "French Café";
        priceRange = "$$";
        description = "Historic 1887 café in Saint-Germain frequented by Sartre and Picasso";
        mustTry = "Croque Monsieur,French Onion Soup,Croissant,Café au Lait";
      },
      {
        id = 3;
        name = "Ichiran Ramen Shibuya";
        city = "Tokyo";
        country = "Japan";
        cuisine = "Japanese Ramen";
        priceRange = "$";
        description = "Famous solo-dining ramen chain where you customize your perfect bowl";
        mustTry = "Tonkotsu Ramen,Gyoza,Extra Noodles";
      },
      {
        id = 4;
        name = "Nobu Tokyo";
        city = "Tokyo";
        country = "Japan";
        cuisine = "Japanese-Peruvian Fusion";
        priceRange = "$$$";
        description = "World-famous fusion restaurant combining Japanese precision with South American flavors";
        mustTry = "Black Cod Miso,Yellowtail Jalapeño,Wagyu Tataki,Mochi Ice Cream";
      },
      {
        id = 5;
        name = "La Colombe";
        city = "Cape Town";
        country = "South Africa";
        cuisine = "Modern South African";
        priceRange = "$$$";
        description = "Award-winning restaurant on Constantia wine estate serving creative Cape cuisine";
        mustTry = "Cape Malay Curry,Springbok Loin,Malva Pudding";
      },
      {
        id = 6;
        name = "Katz's Delicatessen";
        city = "New York";
        country = "USA";
        cuisine = "Jewish American Deli";
        priceRange = "$$";
        description = "Legendary 1888 deli famous for pastrami sandwiches";
        mustTry = "Pastrami on Rye,Matzo Ball Soup,Knish,Cheesecake";
      },
      {
        id = 7;
        name = "Carnivore Restaurant";
        city = "Nairobi";
        country = "Kenya";
        cuisine = "Kenyan BBQ";
        priceRange = "$$";
        description = "Iconic Nairobi restaurant serving exotic game meats including ostrich and crocodile";
        mustTry = "Nyama Choma,Ostrich Steak,Maasai Soup,Malindi Coconut";
      },
      {
        id = 8;
        name = "El Nacional";
        city = "Barcelona";
        country = "Spain";
        cuisine = "Catalan Tapas";
        priceRange = "$$";
        description = "Stunning food hall in an 1889 building serving every kind of Catalan cuisine";
        mustTry = "Pan con Tomate,Patatas Bravas,Jamón Ibérico,Crema Catalana";
      },
      {
        id = 9;
        name = "Al Mahara";
        city = "Dubai";
        country = "UAE";
        cuisine = "Seafood Fine Dining";
        priceRange = "$$$$";
        description = "Extraordinary underwater restaurant inside Burj Al Arab with floor-to-ceiling aquarium";
        mustTry = "Lobster Thermidor,Sea Bass Carpaccio,Wagyu Beef,Arabic Mezze";
      },
      {
        id = 10;
        name = "Jay Fai";
        city = "Bangkok";
        country = "Thailand";
        cuisine = "Thai Street Food";
        priceRange = "$$";
        description = "Michelin-starred street food stall run by the legendary chef Supinya Junsuta since 1985";
        mustTry = "Crab Omelette,Pad See Ew,Tom Yum,Drunken Noodles";
      },
    ];

    {
      hotels = seedHotels;
      cities = seedCities;
      guides = seedGuides;
      transports = seedTransports;
      restaurants = seedRestaurants;
      reviews = seedReviews;
    };
  };

  public shared ({ caller }) func initializeWithSeedData() : async Bool {
    // Idempotent: only seed if data is empty
    if (cities.size() > 0) {
      return false;
    };
    let seedData = getSeedData();
    for (hotel in seedData.hotels.values()) {
      hotels.add(hotel.id, hotel);
    };
    for (city in seedData.cities.values()) {
      cities.add(city.id, city);
    };
    for (guide in seedData.guides.values()) {
      guides.add(guide.id, guide);
    };
    for (transport in seedData.transports.values()) {
      transports.add(transport.id, transport);
    };
    for (restaurant in seedData.restaurants.values()) {
      restaurants.add(restaurant.id, restaurant);
    };
    for (review in seedData.reviews.values()) {
      reviews.add(review.id, review);
    };
    true;
  };

  // Utility query function to get server time for testing/dev.
  public query ({ caller }) func getCurrentTime() : async Int {
    Time.now();
  };
};

