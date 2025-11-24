// src/components/Home.js
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Home.css'; // We'll create this file

const Home = ({ onBooking, onNavigate }) => {
  const { t } = useTranslation();

  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1,
    busType: 'all'
  });

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: [0, 3000],
    departureTime: 'all',
    busOperator: 'all',
    amenities: [],
    sortBy: 'recommended'
  });

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Surat', 'Kanpur', 'Nagpur', 'Patna', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Vadodara', 'Ludhiana', 'Vijayawada', 'Tirupati', 'Warangal', 'Karimnagar', 'Nizamabad'];
  const busOperators = ['Express Bus', 'Luxury Coach', 'Green Line', 'Travel Safe', 'Comfort Rides'];
  const amenitiesList = ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket', 'Reading Light'];
  const departureTimes = [
    { value: 'all', label: 'Any Time' },
    { value: 'morning', label: 'Morning (6AM - 12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM - 6PM)' },
    { value: 'evening', label: 'Evening (6PM - 12AM)' },
    { value: 'night', label: 'Night (12AM - 6AM)' }
  ];

 const buses = [
  {
    id: 1,
    name: 'Express Bus',
    operator: 'Express Bus',
    from: 'Mumbai',
    to: 'Delhi',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 1200,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Reading Light'],
    seatsAvailable: 15,
    rating: 4.2,
    reviews: 128,
    departureCategory: 'evening'
  },
  {
    id: 2,
    name: 'Luxury Coach',
    operator: 'Luxury Coach',
    from: 'Mumbai',
    to: 'Delhi',
    time: '10:30 PM',
    arrivalTime: '08:30 AM',
    price: 1800,
    duration: '10h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 8,
    rating: 4.7,
    reviews: 89,
    departureCategory: 'night'
  },
  {
    id: 3,
    name: 'Economy Bus',
    operator: 'Travel Safe',
    from: 'Mumbai',
    to: 'Delhi',
    time: '02:15 PM',
    arrivalTime: '02:15 AM',
    price: 800,
    duration: '12h 00m',
    type: 'Non-AC',
    amenities: ['AC'],
    seatsAvailable: 25,
    rating: 3.8,
    reviews: 203,
    departureCategory: 'afternoon'
  },
  {
    id: 4,
    name: 'Night Rider',
    operator: 'Comfort Rides',
    from: 'Mumbai',
    to: 'Delhi',
    time: '11:30 PM',
    arrivalTime: '11:30 AM',
    price: 1500,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 12,
    rating: 4.4,
    reviews: 67,
    departureCategory: 'night'
  },
  {
    id: 5,
    name: 'Business Express',
    operator: 'Green Line',
    from: 'Mumbai',
    to: 'Delhi',
    time: '07:00 PM',
    arrivalTime: '07:00 AM',
    price: 2500,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket', 'Reading Light'],
    seatsAvailable: 6,
    rating: 4.9,
    reviews: 45,
    departureCategory: 'evening'
  },
  {
    id: 6,
    name: 'Volvo AC Sleeper',
    operator: 'Volvo Bus Service',
    from: 'Bangalore',
    to: 'Chennai',
    time: '09:00 PM',
    arrivalTime: '05:00 AM',
    price: 900,
    duration: '8h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Blanket'],
    seatsAvailable: 18,
    rating: 4.5,
    reviews: 156,
    departureCategory: 'night'
  },
  {
    id: 7,
    name: 'Orange Tours',
    operator: 'Orange Tours',
    from: 'Delhi',
    to: 'Jaipur',
    time: '06:30 AM',
    arrivalTime: '11:30 AM',
    price: 400,
    duration: '5h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 22,
    rating: 4.1,
    reviews: 89,
    departureCategory: 'morning'
  },
  {
    id: 8,
    name: 'SRS Travels',
    operator: 'SRS Travels',
    from: 'Hyderabad',
    to: 'Bangalore',
    time: '10:00 PM',
    arrivalTime: '06:00 AM',
    price: 1200,
    duration: '8h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Snacks'],
    seatsAvailable: 14,
    rating: 4.3,
    reviews: 112,
    departureCategory: 'night'
  },
  {
    id: 9,
    name: 'KPN Travels',
    operator: 'KPN Travels',
    from: 'Chennai',
    to: 'Kolkata',
    time: '07:30 PM',
    arrivalTime: '02:30 PM',
    price: 2200,
    duration: '19h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket', 'Reading Light'],
    seatsAvailable: 10,
    rating: 4.6,
    reviews: 78,
    departureCategory: 'evening'
  },
  {
    id: 10,
    name: 'Morning Star',
    operator: 'Morning Star Travels',
    from: 'Pune',
    to: 'Mumbai',
    time: '07:00 AM',
    arrivalTime: '11:00 AM',
    price: 500,
    duration: '4h 00m',
    type: 'Non-AC',
    amenities: ['AC'],
    seatsAvailable: 30,
    rating: 3.9,
    reviews: 203,
    departureCategory: 'morning'
  },
  {
    id: 11,
    name: 'Royal Cruiser',
    operator: 'Royal Cruiser',
    from: 'Kolkata',
    to: 'Delhi',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 1800,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Blanket'],
    seatsAvailable: 16,
    rating: 4.4,
    reviews: 134,
    departureCategory: 'evening'
  },
  {
    id: 12,
    name: 'City Travels',
    operator: 'City Travels',
    from: 'Ahmedabad',
    to: 'Mumbai',
    time: '11:00 PM',
    arrivalTime: '06:00 AM',
    price: 800,
    duration: '7h 00m',
    type: 'AC Sleeper',
    amenities: ['AC', 'Charging Port', 'Blanket'],
    seatsAvailable: 20,
    rating: 4.0,
    reviews: 95,
    departureCategory: 'night'
  },
  {
    id: 13,
    name: 'Executive Coach',
    operator: 'Executive Travels',
    from: 'Lucknow',
    to: 'Delhi',
    time: '09:00 AM',
    arrivalTime: '03:00 PM',
    price: 600,
    duration: '6h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Snacks'],
    seatsAvailable: 12,
    rating: 4.7,
    reviews: 67,
    departureCategory: 'morning'
  },
  {
    id: 14,
    name: 'Comfort Line',
    operator: 'Comfort Line',
    from: 'Surat',
    to: 'Mumbai',
    time: '02:00 PM',
    arrivalTime: '08:00 PM',
    price: 700,
    duration: '6h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 25,
    rating: 4.2,
    reviews: 88,
    departureCategory: 'afternoon'
  },
  {
    id: 15,
    name: 'Premium Express',
    operator: 'Premium Express',
    from: 'Jaipur',
    to: 'Delhi',
    time: '06:00 PM',
    arrivalTime: '11:00 PM',
    price: 800,
    duration: '5h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 8,
    rating: 4.8,
    reviews: 45,
    departureCategory: 'evening'
  },
  {
    id: 16,
    name: 'Goa Express',
    operator: 'Goa Travels',
    from: 'Mumbai',
    to: 'Goa',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 1500,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Blanket'],
    seatsAvailable: 12,
    rating: 4.6,
    reviews: 98,
    departureCategory: 'evening'
  },
  {
    id: 17,
    name: 'Himalayan Express',
    operator: 'Himalayan Tours',
    from: 'Delhi',
    to: 'Dehradun',
    time: '10:00 PM',
    arrivalTime: '06:00 AM',
    price: 900,
    duration: '8h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket'],
    seatsAvailable: 15,
    rating: 4.3,
    reviews: 67,
    departureCategory: 'night'
  },
  {
    id: 18,
    name: 'Coastal Cruiser',
    operator: 'Coastal Travels',
    from: 'Chennai',
    to: 'Pondicherry',
    time: '07:00 AM',
    arrivalTime: '11:00 AM',
    price: 400,
    duration: '4h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 20,
    rating: 4.2,
    reviews: 56,
    departureCategory: 'morning'
  },
  {
    id: 19,
    name: 'Golden Chariot',
    operator: 'Golden Travels',
    from: 'Bangalore',
    to: 'Mysore',
    time: '06:00 AM',
    arrivalTime: '10:00 AM',
    price: 350,
    duration: '4h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Snacks'],
    seatsAvailable: 10,
    rating: 4.7,
    reviews: 89,
    departureCategory: 'morning'
  },
  {
    id: 20,
    name: 'Desert Rider',
    operator: 'Desert Travels',
    from: 'Jaipur',
    to: 'Jodhpur',
    time: '09:00 PM',
    arrivalTime: '05:00 AM',
    price: 600,
    duration: '8h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket'],
    seatsAvailable: 18,
    rating: 4.4,
    reviews: 72,
    departureCategory: 'night'
  },
  {
    id: 21,
    name: 'Mumbai Express',
    operator: 'Mumbai Travels',
    from: 'Mumbai',
    to: 'Bangalore',
    time: '06:00 AM',
    arrivalTime: '06:00 PM',
    price: 1500,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Reading Light'],
    seatsAvailable: 20,
    rating: 4.3,
    reviews: 150,
    departureCategory: 'morning'
  },
  {
    id: 22,
    name: 'Bangalore Deluxe',
    operator: 'Bangalore Coaches',
    from: 'Bangalore',
    to: 'Delhi',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 2000,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 12,
    rating: 4.6,
    reviews: 98,
    departureCategory: 'night'
  },
  {
    id: 23,
    name: 'Chennai Connect',
    operator: 'Chennai Bus Service',
    from: 'Chennai',
    to: 'Delhi',
    time: '07:00 PM',
    arrivalTime: '07:00 AM',
    price: 1800,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 16,
    rating: 4.4,
    reviews: 120,
    departureCategory: 'evening'
  },
  {
    id: 24,
    name: 'Hyderabad Highway',
    operator: 'Hyderabad Travels',
    from: 'Hyderabad',
    to: 'Mumbai',
    time: '09:00 PM',
    arrivalTime: '09:00 AM',
    price: 1400,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Blanket'],
    seatsAvailable: 18,
    rating: 4.5,
    reviews: 110,
    departureCategory: 'night'
  },
  {
    id: 25,
    name: 'Pune Premier',
    operator: 'Pune Bus Lines',
    from: 'Pune',
    to: 'Bangalore',
    time: '05:00 AM',
    arrivalTime: '05:00 PM',
    price: 1200,
    duration: '12h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 22,
    rating: 4.2,
    reviews: 85,
    departureCategory: 'morning'
  },
  {
    id: 26,
    name: 'Ahmedabad Arrow',
    operator: 'Ahmedabad Express',
    from: 'Ahmedabad',
    to: 'Delhi',
    time: '10:00 PM',
    arrivalTime: '10:00 AM',
    price: 1600,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 10,
    rating: 4.7,
    reviews: 95,
    departureCategory: 'night'
  },
  {
    id: 27,
    name: 'Jaipur Journey',
    operator: 'Jaipur Tours',
    from: 'Jaipur',
    to: 'Bangalore',
    time: '06:30 AM',
    arrivalTime: '06:30 PM',
    price: 2200,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 14,
    rating: 4.3,
    reviews: 75,
    departureCategory: 'morning'
  },
  {
    id: 28,
    name: 'Lucknow Link',
    operator: 'Lucknow Coaches',
    from: 'Lucknow',
    to: 'Chennai',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 2500,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket', 'Reading Light'],
    seatsAvailable: 8,
    rating: 4.8,
    reviews: 60,
    departureCategory: 'night'
  },
  {
    id: 29,
    name: 'Surat Shuttle',
    operator: 'Surat Travels',
    from: 'Surat',
    to: 'Bangalore',
    time: '07:00 AM',
    arrivalTime: '07:00 PM',
    price: 1900,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket'],
    seatsAvailable: 16,
    rating: 4.4,
    reviews: 90,
    departureCategory: 'morning'
  },
  {
    id: 30,
    name: 'Kanpur Cruiser',
    operator: 'Kanpur Bus Service',
    from: 'Kanpur',
    to: 'Delhi',
    time: '09:00 AM',
    arrivalTime: '03:00 PM',
    price: 700,
    duration: '6h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 24,
    rating: 4.1,
    reviews: 110,
    departureCategory: 'morning'
  },
  {
    id: 31,
    name: 'Delhi Express',
    operator: 'Delhi Travels',
    from: 'Delhi',
    to: 'Mumbai',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 1200,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Reading Light'],
    seatsAvailable: 15,
    rating: 4.2,
    reviews: 128,
    departureCategory: 'evening'
  },
  {
    id: 32,
    name: 'Bangalore Deluxe',
    operator: 'Bangalore Coaches',
    from: 'Bangalore',
    to: 'Delhi',
    time: '10:30 PM',
    arrivalTime: '08:30 AM',
    price: 1800,
    duration: '10h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 8,
    rating: 4.7,
    reviews: 89,
    departureCategory: 'night'
  },
  {
    id: 33,
    name: 'Chennai Connect',
    operator: 'Chennai Bus Service',
    from: 'Chennai',
    to: 'Delhi',
    time: '07:00 PM',
    arrivalTime: '07:00 AM',
    price: 1800,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 16,
    rating: 4.4,
    reviews: 120,
    departureCategory: 'evening'
  },
  {
    id: 34,
    name: 'Hyderabad Highway',
    operator: 'Hyderabad Travels',
    from: 'Hyderabad',
    to: 'Delhi',
    time: '09:00 PM',
    arrivalTime: '09:00 AM',
    price: 1400,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Blanket'],
    seatsAvailable: 18,
    rating: 4.5,
    reviews: 110,
    departureCategory: 'night'
  },
  {
    id: 35,
    name: 'Pune Premier',
    operator: 'Pune Bus Lines',
    from: 'Pune',
    to: 'Delhi',
    time: '05:00 AM',
    arrivalTime: '05:00 PM',
    price: 1200,
    duration: '12h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 22,
    rating: 4.2,
    reviews: 85,
    departureCategory: 'morning'
  },
  {
    id: 36,
    name: 'Ahmedabad Arrow',
    operator: 'Ahmedabad Express',
    from: 'Ahmedabad',
    to: 'Delhi',
    time: '10:00 PM',
    arrivalTime: '10:00 AM',
    price: 1600,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 10,
    rating: 4.7,
    reviews: 95,
    departureCategory: 'night'
  },
  {
    id: 37,
    name: 'Jaipur Journey',
    operator: 'Jaipur Tours',
    from: 'Jaipur',
    to: 'Mumbai',
    time: '06:30 AM',
    arrivalTime: '06:30 PM',
    price: 2200,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 14,
    rating: 4.3,
    reviews: 75,
    departureCategory: 'morning'
  },
  {
    id: 38,
    name: 'Lucknow Link',
    operator: 'Lucknow Coaches',
    from: 'Lucknow',
    to: 'Mumbai',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 2500,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket', 'Reading Light'],
    seatsAvailable: 8,
    rating: 4.8,
    reviews: 60,
    departureCategory: 'night'
  },
  {
    id: 39,
    name: 'Surat Shuttle',
    operator: 'Surat Travels',
    from: 'Surat',
    to: 'Delhi',
    time: '07:00 AM',
    arrivalTime: '07:00 PM',
    price: 1900,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket'],
    seatsAvailable: 16,
    rating: 4.4,
    reviews: 90,
    departureCategory: 'morning'
  },
  {
    id: 40,
    name: 'Kolkata Cruiser',
    operator: 'Kolkata Bus Service',
    from: 'Kolkata',
    to: 'Delhi',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 1800,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Blanket'],
    seatsAvailable: 16,
    rating: 4.4,
    reviews: 134,
    departureCategory: 'evening'
  },
  {
    id: 41,
    name: 'Andhra Express',
    operator: 'Andhra Travels',
    from: 'Vijayawada',
    to: 'Hyderabad',
    time: '06:00 AM',
    arrivalTime: '10:00 AM',
    price: 600,
    duration: '4h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket'],
    seatsAvailable: 20,
    rating: 4.3,
    reviews: 89,
    departureCategory: 'morning'
  },
  {
    id: 42,
    name: 'Tirupati Pilgrim',
    operator: 'Tirupati Tours',
    from: 'Tirupati',
    to: 'Chennai',
    time: '07:00 PM',
    arrivalTime: '11:00 PM',
    price: 450,
    duration: '4h 00m',
    type: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Port'],
    seatsAvailable: 25,
    rating: 4.5,
    reviews: 156,
    departureCategory: 'evening'
  },
  {
    id: 43,
    name: 'Telangana Highway',
    operator: 'Telangana Bus Service',
    from: 'Warangal',
    to: 'Hyderabad',
    time: '09:00 AM',
    arrivalTime: '01:00 PM',
    price: 350,
    duration: '4h 00m',
    type: 'Non-AC',
    amenities: ['AC'],
    seatsAvailable: 30,
    rating: 3.9,
    reviews: 67,
    departureCategory: 'morning'
  },
  {
    id: 44,
    name: 'Karimnagar Connect',
    operator: 'Karimnagar Travels',
    from: 'Karimnagar',
    to: 'Mumbai',
    time: '08:00 PM',
    arrivalTime: '08:00 AM',
    price: 1800,
    duration: '12h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Restroom', 'Snacks', 'Blanket'],
    seatsAvailable: 12,
    rating: 4.6,
    reviews: 78,
    departureCategory: 'night'
  },
  {
    id: 45,
    name: 'Nizamabad Express',
    operator: 'Nizamabad Coaches',
    from: 'Nizamabad',
    to: 'Delhi',
    time: '10:00 PM',
    arrivalTime: '10:00 AM',
    price: 2200,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 18,
    rating: 4.2,
    reviews: 95,
    departureCategory: 'night'
  },
  {
    id: 46,
    name: 'Visakha Voyager',
    operator: 'Visakha Travels',
    from: 'Visakhapatnam',
    to: 'Vijayawada',
    time: '02:00 PM',
    arrivalTime: '06:00 PM',
    price: 500,
    duration: '4h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Reading Light'],
    seatsAvailable: 22,
    rating: 4.4,
    reviews: 112,
    departureCategory: 'afternoon'
  },
  {
    id: 47,
    name: 'South India Deluxe',
    operator: 'South India Bus Lines',
    from: 'Tirupati',
    to: 'Bangalore',
    time: '11:00 PM',
    arrivalTime: '03:00 AM',
    price: 700,
    duration: '4h 00m',
    type: 'Luxury',
    amenities: ['WiFi', 'AC', 'Charging Port', 'TV', 'Snacks', 'Blanket'],
    seatsAvailable: 15,
    rating: 4.7,
    reviews: 134,
    departureCategory: 'night'
  },
  {
    id: 48,
    name: 'Telangana Premier',
    operator: 'Telangana Express',
    from: 'Warangal',
    to: 'Chennai',
    time: '07:00 AM',
    arrivalTime: '07:00 PM',
    price: 1600,
    duration: '12h 00m',
    type: 'AC Sleeper',
    amenities: ['WiFi', 'AC', 'Charging Port', 'Restroom', 'Blanket'],
    seatsAvailable: 20,
    rating: 4.3,
    reviews: 88,
    departureCategory: 'morning'
  }
];


  const [filteredBuses, setFilteredBuses] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (searchData.from && searchData.to) {
      filterBuses();
      setHasSearched(true);
    } else {
      setFilteredBuses(buses);
      setHasSearched(false);
    }
  }, [searchData, filters]);

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleFilterChange = (filterType, value) => {
    setFilters({
      ...filters,
      [filterType]: value
    });
  };

  const handleAmenityToggle = (amenity) => {
    const updatedAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];

    setFilters({
      ...filters,
      amenities: updatedAmenities
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    filterBuses();
    setHasSearched(true);
  };

  const filterBuses = () => {
    let results = buses.filter(bus => {
      // Filter by price
      if (bus.price < filters.priceRange[0] || bus.price > filters.priceRange[1]) return false;

      // Filter by bus type
      if (searchData.busType !== 'all' && bus.type !== searchData.busType) return false;

      // Filter by operator
      if (filters.busOperator !== 'all' && bus.operator !== filters.busOperator) return false;

      // Filter by departure time
      if (filters.departureTime !== 'all' && bus.departureCategory !== filters.departureTime) return false;

      // Filter by amenities
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity =>
          bus.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    });

    // Sort results
    switch (filters.sortBy) {
      case 'price-low':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        results.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        results.sort((a, b) => {
          const aDuration = parseInt(a.duration);
          const bDuration = parseInt(b.duration);
          return aDuration - bDuration;
        });
        break;
      case 'departure':
        results.sort((a, b) => a.time.localeCompare(b.time));
        break;
      default: // recommended
        results.sort((a, b) => b.rating - a.rating || a.price - b.price);
    }

    setFilteredBuses(results);
  };

  const handleBook = (bus) => {
    onBooking({
      bus: bus,
      searchData: searchData
    });
  };

  const getSeatAvailabilityColor = (seats) => {
    if (seats > 10) return '#28a745';
    if (seats > 5) return '#ffc107';
    if (seats > 0) return '#fd7e14';
    return '#dc3545';
  };

  const getSeatAvailabilityClass = (seats) => {
    if (seats > 10) return '';
    if (seats > 5) return 'few';
    if (seats > 0) return 'last';
    return 'sold';
  };

  const getSeatAvailabilityText = (seats) => {
    if (seats > 10) return 'Good availability';
    if (seats > 5) return 'Few seats left';
    if (seats > 0) return 'Last few seats';
    return 'Sold out';
  };

  const renderStars = (rating) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${star <= rating ? 'filled' : ''}`}
          >
            ★
          </span>
        ))}
        <span className="rating-number">
          {rating}
        </span>
      </div>
    );
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">
          🚐 {t('Welcome to Bus Booking')}
        </h1>
        <p className="hero-subtitle">
          Book bus tickets across India with the best prices and comfort
        </p>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <h2 className="search-title">
          🚍 {t('Book Your Bus Ticket')}
        </h2>
        <form onSubmit={handleSearch} className="search-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                📍 From City
              </label>
              <select
                name="from"
                value={searchData.from}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">Select Departure City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                🎯 To City
              </label>
              <select
                name="to"
                value={searchData.to}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">Select Destination City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                📅 Travel Date
              </label>
              <input
                type="date"
                name="date"
                value={searchData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                👥 Passengers
              </label>
              <select
                name="passengers"
                value={searchData.passengers}
                onChange={handleChange}
                className="form-select"
              >
                {[1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="button-grid">
            <div className="form-group">
              <label className="form-label">
                🚌 Bus Type
              </label>
              <select
                name="busType"
                value={searchData.busType}
                onChange={handleChange}
                className="form-select"
              >
                <option value="all">All Bus Types</option>
                <option value="AC Sleeper">AC Sleeper</option>
                <option value="Luxury">Luxury</option>
                <option value="Non-AC">Non-AC</option>
                <option value="Semi-Sleeper">Semi-Sleeper</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-secondary"
            >
              {showFilters ? '❌ Hide Filters' : '🔧 Advanced Filters'}
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              🔍 Search Buses
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div style={{
              marginTop: '30px',
              padding: '30px',
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
              borderRadius: '15px',
              border: '1px solid #dee2e6'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '25px'
              }}>
                <h4 style={{
                  margin: 0,
                  color: '#495057',
                  fontSize: '20px',
                  fontWeight: '600'
                }}>
                  Advanced Filters
                </h4>
                <button
                  type="button"
                  onClick={() => setFilters({
                    priceRange: [0, 3000],
                    departureTime: 'all',
                    busOperator: 'all',
                    amenities: [],
                    sortBy: 'recommended'
                  })}
                  className="btn btn-secondary"
                  style={{
                    fontSize: '14px',
                    padding: '8px 16px',
                    borderRadius: '8px'
                  }}
                >
                  Reset Filters
                </button>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '30px'
              }}>
                {/* Price Range */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '15px',
                    fontWeight: 'bold',
                    color: '#495057',
                    fontSize: '16px'
                  }}>
                    💰 Price Range: ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    value={filters.priceRange[1]}
                    onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
                    style={{
                      width: '100%',
                      height: '8px',
                      borderRadius: '5px',
                      background: '#ddd',
                      outline: 'none'
                    }}
                  />
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    color: '#666',
                    marginTop: '8px'
                  }}>
                    <span>₹0</span>
                    <span>₹3000</span>
                  </div>
                </div>

                {/* Departure Time */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontWeight: 'bold',
                    color: '#495057',
                    fontSize: '16px'
                  }}>
                    🕒 Departure Time
                  </label>
                  <select
                    value={filters.departureTime}
                    onChange={(e) => handleFilterChange('departureTime', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ced4da',
                      fontSize: '14px',
                      background: 'white'
                    }}
                  >
                    {departureTimes.map(time => (
                      <option key={time.value} value={time.value}>{time.label}</option>
                    ))}
                  </select>
                </div>

                {/* Bus Operator */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontWeight: 'bold',
                    color: '#495057',
                    fontSize: '16px'
                  }}>
                    🏢 Bus Operator
                  </label>
                  <select
                    value={filters.busOperator}
                    onChange={(e) => handleFilterChange('busOperator', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ced4da',
                      fontSize: '14px',
                      background: 'white'
                    }}
                  >
                    <option value="all">All Operators</option>
                    {busOperators.map(operator => (
                      <option key={operator} value={operator}>{operator}</option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '12px',
                    fontWeight: 'bold',
                    color: '#495057',
                    fontSize: '16px'
                  }}>
                    📊 Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ced4da',
                      fontSize: '14px',
                      background: 'white'
                    }}
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="duration">Shortest Duration</option>
                    <option value="departure">Earliest Departure</option>
                  </select>
                </div>

                {/* Amenities */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '18px',
                    fontWeight: 'bold',
                    color: '#495057',
                    fontSize: '16px'
                  }}>
                    🛠️ Amenities
                  </label>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '12px'
                  }}>
                    {amenitiesList.map(amenity => (
                      <label key={amenity} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '14px',
                        padding: '10px 15px',
                        background: filters.amenities.includes(amenity) ? '#e3f2fd' : '#f8f9fa',
                        border: `2px solid ${filters.amenities.includes(amenity) ? '#2196f3' : '#dee2e6'}`,
                        borderRadius: '10px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontWeight: filters.amenities.includes(amenity) ? '600' : '400'
                      }}>
                        <input
                          type="checkbox"
                          checked={filters.amenities.includes(amenity)}
                          onChange={() => handleAmenityToggle(amenity)}
                          style={{ display: 'none' }}
                        />
                        <span style={{
                          color: filters.amenities.includes(amenity) ? '#2196f3' : '#495057'
                        }}>
                          {amenity === 'WiFi' && '📶'}
                          {amenity === 'AC' && '❄️'}
                          {amenity === 'Charging Port' && '🔌'}
                          {amenity === 'TV' && '📺'}
                          {amenity === 'Restroom' && '🚻'}
                          {amenity === 'Snacks' && '🍪'}
                          {amenity === 'Blanket' && '🛌'}
                          {amenity === 'Reading Light' && '💡'}
                          {amenity}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Results Section */}
      <div style={{ padding: '0 30px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          padding: '20px 25px',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{
            margin: 0,
            color: '#333',
            fontSize: '24px',
            fontWeight: '600'
          }}>
            🚌 Available Buses
            <span style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              padding: '4px 12px',
              borderRadius: '15px',
              fontSize: '16px',
              marginLeft: '15px',
              fontWeight: '600'
            }}>
              {filteredBuses.length} found
            </span>
          </h3>
          <div style={{
            fontSize: '16px',
            color: '#666',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span>Sorted by:</span>
            <strong style={{
              color: '#667eea',
              background: 'rgba(102, 126, 234, 0.1)',
              padding: '4px 12px',
              borderRadius: '8px'
            }}>
              {filters.sortBy === 'recommended' && 'Recommended'}
              {filters.sortBy === 'price-low' && 'Price: Low to High'}
              {filters.sortBy === 'price-high' && 'Price: High to Low'}
              {filters.sortBy === 'rating' && 'Highest Rated'}
              {filters.sortBy === 'duration' && 'Shortest Duration'}
              {filters.sortBy === 'departure' && 'Earliest Departure'}
            </strong>
          </div>
        </div>

        {/* Bus Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
          gap: '25px'
        }}>
          {filteredBuses.map(bus => (
            <div key={bus.id} style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '25px',
              boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
            }}
            >
              {/* Bus Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '20px'
              }}>
                <div>
                  <h4 style={{
                    margin: '0 0 8px 0',
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#2c3e50'
                  }}>
                    {bus.name}
                  </h4>
                  <p style={{
                    margin: 0,
                    color: '#7f8c8d',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    {bus.operator}
                  </p>
                </div>
                <div style={{
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'uppercase'
                }}>
                  {bus.type}
                </div>
              </div>

              {/* Route and Time */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#2c3e50',
                    marginBottom: '4px'
                  }}>
                    {bus.time}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: '#7f8c8d',
                    fontWeight: '500'
                  }}>
                    {bus.from}
                  </div>
                </div>

                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '8px'
                  }}>
                    <div style={{
                      height: '2px',
                      background: 'linear-gradient(90deg, #667eea, #764ba2)',
                      flex: 1,
                      margin: '0 10px'
                    }}></div>
                    <span style={{
                      background: '#f8f9fa',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#495057',
                      fontWeight: '600'
                    }}>
                      {bus.duration}
                    </span>
                    <div style={{
                      height: '2px',
                      background: 'linear-gradient(90deg, #667eea, #764ba2)',
                      flex: 1,
                      margin: '0 10px'
                    }}></div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#95a5a6',
                    fontWeight: '500'
                  }}>
                    Duration
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#2c3e50',
                    marginBottom: '4px'
                  }}>
                    {bus.arrivalTime}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: '#7f8c8d',
                    fontWeight: '500'
                  }}>
                    {bus.to}
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '20px'
              }}>
                {bus.amenities.map(amenity => (
                  <span key={amenity} style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {amenity === 'WiFi' && '📶'}
                    {amenity === 'AC' && '❄️'}
                    {amenity === 'Charging Port' && '🔌'}
                    {amenity === 'TV' && '📺'}
                    {amenity === 'Restroom' && '🚻'}
                    {amenity === 'Snacks' && '🍪'}
                    {amenity === 'Blanket' && '🛌'}
                    {amenity === 'Reading Light' && '💡'}
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Rating and Reviews */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {renderStars(bus.rating)}
                  <span style={{
                    fontSize: '14px',
                    color: '#7f8c8d',
                    fontWeight: '500'
                  }}>
                    ({bus.reviews} reviews)
                  </span>
                </div>
                <div className={`seat-availability ${getSeatAvailabilityClass(bus.seatsAvailable)}`}>
                  {getSeatAvailabilityText(bus.seatsAvailable)}
                </div>
              </div>

              {/* Price and Book Button */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#2c3e50',
                    marginBottom: '4px'
                  }}>
                    ₹{bus.price}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#7f8c8d'
                  }}>
                    per passenger
                  </div>
                </div>
                <button
                  onClick={() => handleBook(bus)}
                  disabled={bus.seatsAvailable === 0}
                  style={{
                    background: bus.seatsAvailable === 0 ? '#bdc3c7' : 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: bus.seatsAvailable === 0 ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    if (bus.seatsAvailable > 0) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (bus.seatsAvailable > 0) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                    }
                  }}
                >
                  {bus.seatsAvailable === 0 ? 'Sold Out' : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
