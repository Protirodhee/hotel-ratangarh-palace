/**
 * =============================================================================
 * HOTEL CONFIGURATION FILE
 * =============================================================================
 *
 * This is the ONLY file you need to edit to customize the website for your hotel.
 * All hotel information, contact details, rates, and content are defined here.
 *
 * IMPORTANT: Fields marked "OWNER EDITABLE" need to be filled in by the hotel owner.
 *            Fields with values are VERIFIED and should not be changed unless updating.
 *
 * ============================================================================= */

export const hotel = {
  name: 'Hotel Ratangarh Palace',
  tagline: 'Heritage Heart of Jaipur',
  classification: '3-Star Heritage-Style Hotel',
  totalRooms: 29,
  address: 'Plot No. 56, Harikishan Somani Marg, Hathroi Fort',
  neighbourhood: 'near Banipark, Gopalbari',
  city: 'Jaipur, Rajasthan 302001',
  fullAddress: 'Plot No. 56, Harikishan Somani Marg, Hathroi Fort, near Banipark, Jaipur, Rajasthan 302001',
  phone: {
    landline: '+91 141 401 2555',
    landlineDisplay: '+91 141 401 2555',
    mobile: '+91 95871 30666',
    mobileDisplay: '+91 95871 30666',
  },
  whatsapp: '+91 95871 30666', // Official WhatsApp Reservation Number
  checkIn: '1:00 PM',
  checkOut: '12:00 PM',
  instagram: 'https://www.instagram.com/_ratangarhpalace_',
  email: null, // OWNER_EDITABLE
  googleMapsUrl: 'https://maps.app.goo.gl/yN6ZEeKggyUUNfxJ8',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1!2d75.8068!3d26.9248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db52ea76c398d%3A0xe46669cc91e396ad!2sHotel%20Ratangarh%20Palace!5e0!3m2!1sen!2sin!4v1',
  ratings: {
    goibibo: { score: '3.9', total: '5', reviews: 545, label: 'Goibibo' },
    agoda: { score: '7.5', total: '10', reviews: 504, label: 'Agoda' },
    tripadvisor: { score: '4', total: '5', reviews: 13, label: 'TripAdvisor' },
  },
};

export const rooms = [
  {
    id: 'comfort',
    name: 'Comfort Room',
    size: '180 sq ft',
    view: 'City View',
    beds: '1 Double Bed',
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Air Conditioning', 'Free Wi-Fi', 'Flat-screen TV', 'Private Bathroom', 'Work Desk'],
    description: 'A well-appointed retreat offering city views and all essential comforts. Ideal for the independent traveller seeking a clean, quiet base in central Jaipur.',
  },
  {
    id: 'classic',
    name: 'Classic Room',
    size: '250 sq ft',
    view: 'City View',
    beds: '1 Queen Bed',
    image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Air Conditioning', 'Free Wi-Fi', 'Satellite TV', 'Electric Kettle', 'Room Safe'],
    description: 'Our most requested category — spacious, thoughtfully furnished, and finished with warm Rajasthani textures. A comfortable room for couples and leisure guests.',
  },
  {
    id: 'classic-twin',
    name: 'Classic Twin Room',
    size: '220 sq ft',
    view: 'City View',
    beds: '2 Single Beds',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Air Conditioning', 'Free Wi-Fi', 'Satellite TV', 'Work Desk', 'Iron & Board'],
    description: 'Twin configuration perfect for friends or colleagues travelling together. The same warm comfort and city views as the Classic, with flexible sleeping arrangements.',
  },
  {
    id: 'luxury',
    name: 'Luxury Room',
    size: '320 sq ft',
    view: 'City View',
    beds: '1 King Bed',
    image: 'https://images.pexels.com/photos/775219/pexels-photo-775219.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['King Bed', 'Air Conditioning', 'Free Wi-Fi', 'Electric Kettle', 'Room Safe', 'Soundproofing'],
    description: 'Our most generous room — 320 square feet of calm, curated comfort with panoramic city views. For guests who appreciate space, silence, and unhurried mornings.',
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    size: 'OWNER EDITABLE',
    view: 'City View',
    beds: '1 Queen Bed',
    image: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Air Conditioning', 'Free Wi-Fi', 'Satellite TV', 'Electric Kettle', 'Room Safe', 'Balcony'],
    description: 'Elevated in every detail — the Deluxe Room pairs a premium bed configuration with refined décor, balcony access, and the warm palette of Rajasthani craftsmanship.',
  },
  {
    id: 'suite',
    name: 'Suite',
    size: 'OWNER EDITABLE',
    view: 'City View',
    beds: '1 King Bed',
    image: 'https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Separate Living Area', 'King Bed', 'Air Conditioning', 'Free Wi-Fi', 'Fireplace', 'Room Safe'],
    description: 'The most complete expression of the Ratangarh Palace experience — a separate living area, fireplace, and curated heritage touches. Reserve the Suite for occasions that deserve it.',
  },
];

export const amenities = [
  {
    category: 'Dining',
    items: [
      { name: 'Rooftop Restaurant', detail: 'City views, cocktails, live music events' },
      { name: 'Multi-Cuisine Restaurant', detail: 'Italian, pizza, and local Rajasthani dishes' },
      { name: 'Coffee Shop & Terrace', detail: 'Brunch, high tea, cocktails' },
      { name: 'Outdoor Fireplace', detail: 'Atmospheric evening setting' },
    ],
  },
  {
    category: 'In Every Room',
    items: [
      { name: 'Free Wi-Fi', detail: 'High-speed in all rooms' },
      { name: 'Air Conditioning', detail: 'Individual climate control' },
      { name: 'Flat-Screen TV', detail: 'Satellite & cable channels' },
      { name: 'Electric Kettle', detail: 'Tea & coffee making' },
      { name: 'Room Safe', detail: 'In-room security' },
      { name: 'Work Desk', detail: 'For productive stays' },
      { name: 'Soundproofing', detail: 'Quiet, restful environment' },
    ],
  },
  {
    category: 'Hotel Services',
    items: [
      { name: 'Free Private Parking', detail: 'On-site, complimentary' },
      { name: '24-Hour Business Centre', detail: 'Meetings & corporate needs' },
      { name: 'Meeting Rooms', detail: 'Well-equipped, available on request' },
      { name: 'Currency Exchange', detail: 'On-site service' },
      { name: 'Lift / Elevator', detail: 'Access to all floors' },
      { name: 'Daily Housekeeping', detail: 'Thorough room service' },
      { name: 'Power Backup', detail: 'Uninterrupted supply' },
      { name: '24-Hour Front Desk', detail: 'Always available' },
    ],
  },
];

export const attractions = [
  { name: 'Jaipur Railway Station', distance: '1.4 km', time: '5 min drive' },
  { name: 'Sindhi Camp Bus Stand', distance: '1.7 km', time: '6 min drive' },
  { name: 'Raj Mandir Cinema', distance: '1.8 km', time: '8 min drive' },
  { name: 'M.I. Road (Shopping)', distance: '2.0 km', time: '8 min drive' },
  { name: 'City Palace of Jaipur', distance: '2.9 km', time: '12 min drive' },
  { name: 'Jaipur Zoo', distance: '3.4 km', time: '12 min drive' },
  { name: 'Albert Hall Museum', distance: '3.9 km', time: '15 min walk / 8 min drive' },
  { name: 'Jantar Mantar', distance: '4.1 km', time: '14 min drive' },
  { name: 'Hawa Mahal', distance: '4.4 km', time: '10 min drive' },
  { name: 'Birla Planetarium', distance: '2.5 km', time: '10 min drive' },
  { name: 'Amber Fort', distance: '12.9 km', time: '28 min drive' },
  { name: 'Jaipur International Airport', distance: '12.3 km', time: '25 min drive' },
];

export const reviews = [
  {
    id: 1,
    text: 'Nice location in Bani Park. Good ambiance. Staff cooperative. Check-in quick. Room clean with excellent AC.',
    author: 'Verified Guest',
    source: 'TripAdvisor',
    rating: 4,
  },
  {
    id: 2,
    text: 'Very beautiful property. Small and nicely maintained. I really loved their suite. Staff was very helpful and generous.',
    author: 'Verified Guest',
    source: 'TripAdvisor',
    rating: 5,
  },
  {
    id: 3,
    text: 'It was clean, stylish, roomy with excellent service. Food was good and great value for money. Very attentive.',
    author: 'Verified Guest',
    source: 'Goibibo',
    rating: 5,
  },
  {
    id: 4,
    text: 'Rooftop restaurant is good with good preparation of food and reasonably priced. Stay was enjoyable overall.',
    author: 'Verified Guest',
    source: 'TripAdvisor',
    rating: 4,
  },
  {
    id: 5,
    text: 'Parking right in front of the property and a rooftop restaurant as well with live music. Room was clean and spacious.',
    author: 'Verified Guest',
    source: 'Trip.com',
    rating: 4,
  },
  {
    id: 6,
    text: 'Good staff, great experience, convenient location. The room had a comfortable bed and very good Wi-Fi throughout.',
    author: 'Verified Guest',
    source: 'Goibibo',
    rating: 4,
  },
];

export const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Hotel Ratangarh Palace exterior — sandstone facade at dusk in Jaipur',
    category: 'Exterior',
    span: 'large' as const,
  },
  {
    src: 'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Rooftop restaurant with panoramic city views at night in Jaipur',
    category: 'Restaurant',
    span: 'tall' as const,
  },
  {
    src: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Classic room interior with city view at Hotel Ratangarh Palace',
    category: 'Rooms',
    span: 'normal' as const,
  },
  {
    src: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Luxury room — king bed with city view at Hotel Ratangarh Palace',
    category: 'Rooms',
    span: 'normal' as const,
  },
  {
    src: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Hotel lobby and reception area with heritage décor',
    category: 'Lobby',
    span: 'normal' as const,
  },
  {
    src: 'https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Suite living area with separate seating at Hotel Ratangarh Palace',
    category: 'Rooms',
    span: 'tall' as const,
  },
  {
    src: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Restaurant dining — Italian and Rajasthani cuisine at hotel rooftop',
    category: 'Restaurant',
    span: 'large' as const,
  },
  {
    src: 'https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Rajasthani architectural detail and heritage craftsmanship',
    category: 'Architecture',
    span: 'normal' as const,
  },
  {
    src: 'https://images.pexels.com/photos/3659683/pexels-photo-3659683.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Terrace seating area with comfortable lounge seating',
    category: 'Amenities',
    span: 'normal' as const,
  },
];

/**
 * HERO SLIDESHOW IMAGES
 * IMPORTANT: Use actual hotel photos for production.
 */
export const heroSlides = [
  {
    image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Hotel Ratangarh Palace — heritage architecture at golden hour in Jaipur, Rajasthan',
  },
  {
    image: 'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Rooftop restaurant with panoramic city views of Jaipur skyline',
  },
  {
    image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Hotel exterior — sandstone facade illuminated at dusk in Jaipur',
  },
];
