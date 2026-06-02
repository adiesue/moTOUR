This DFD is presented for the prototype only, because it should be seen in the website.

Data Flow Diagram Level 0 (Context Diagram). The DFD Level 0 presents the LakbayKain system as a single process interacting with three external entities: the Tourist or Local Traveler, the Tour Organizer or Administrator, and the Motorcycle Tour Guide. Tourists submit registration details and booking requests and receive booking confirmations and generated itineraries in return. Tour organizers input tour packages, schedules, and rider assignments and receive reservation reports and booking records. Tour guides receive tour assignment details and submit availability confirmations.

Data Flow Diagram Level 1. The DFD Level 1 expands the system into five core processes: (P1) User Management, which handles registration, login, and authentication via Firebase; (P2) Tour Package Management, where the organizer creates and updates available tour packages stored in the Tour Packages data store; (P3) Reservation Processing, which receives booking requests from tourists, validates package availability, and stores confirmed reservations; (P4) Itinerary Management, which generates structured itineraries from confirmed reservation data and makes them accessible to tourists; and (P5) Rider Assignment, which assigns available tour guides to confirmed bookings and sends notifications to the assigned guide. Five data stores support these processes: DS1 Users, DS2 Tour Packages, DS3 Reservations, DS4 Itineraries, and DS5 Riders and Guides — all maintained in MongoDB.

This specific objectives must be seen in the website.

Specific Objectives
Specifically, this project aims to:
1.	To develop a reservation management module that allows tourists and local travelers to browse available motorcycle-based food and scenic tour packages, submit reservations, and view booking status.
2.	To develop an itinerary management module that enables tour organizers to create, update, and manage tour itineraries consisting of food stops, scenic destinations, schedules, and route details.
3.	To develop a tour schedule management module that helps organizers manage available tour dates, time slots, participant capacity, and approved reservations.
4.	To develop a rider or tour guide assignment module that allows organizers to assign available riders or guides to scheduled tours.
5.	To develop a tour package management module that allows administrators to manage tour package details, destination information, food stop details, pricing, duration, and availability.
6.	To develop a centralized admin dashboard that allows tour organizers to monitor reservations, schedules, assigned riders or guides, tour packages, and tour activity records.
7.	To evaluate the developed system using selected ISO/IEC 25010 software quality characteristics in terms of functional suitability, usability, reliability, performance efficiency, and security.
