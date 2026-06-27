import { hotel } from '../data/hotel';

interface EnquiryDetails {
  name?: string;
  room?: string;
  checkIn?: string;
  checkOut?: string;
  rooms?: number;
  message?: string;
}

export function getWhatsAppUrl(details?: EnquiryDetails): string {
  const phoneNumber = hotel.whatsapp.replace(/\D/g, '');

  let message = '';

  if (details) {
    const parts: string[] = [];

    if (details.room) {
      parts.push(`Room: ${details.room}`);
    }
    if (details.checkIn) {
      parts.push(`Check-in: ${details.checkIn}`);
    }
    if (details.checkOut) {
      parts.push(`Check-out: ${details.checkOut}`);
    }
    if (details.rooms) {
      parts.push(`Rooms: ${details.rooms}`);
    }
    if (details.name) {
      parts.push(`Name: ${details.name}`);
    }

    if (parts.length > 0) {
      message = `Hello, I would like to enquire about availability.\n\n${parts.join('\n')}`;
      if (details.message) {
        message += `\n\nMessage: ${details.message}`;
      }
    } else {
      message = 'Hello, I would like to enquire about room availability at Hotel Ratangarh Palace.';
    }
  } else {
    message = 'Hello, I would like to enquire about room availability at Hotel Ratangarh Palace.';
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

export function getCallUrl(): string {
  return `tel:${hotel.phone.landline.replace(/\s/g, '')}`;
}

export function getDirectionsUrl(): string {
  return hotel.googleMapsUrl;
}
