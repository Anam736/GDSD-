// NLPprocessor.js

export function extractListingDetails(transcript) {
  const data = {};
  const normalized = transcript.toLowerCase();

  // Room count
  const roomMatch = normalized.match(/(\d+)\s*(room|rooms|bedrooms|bedroom)/i);
  if (roomMatch) data.numberRooms = parseInt(roomMatch[1]);

  // Build year
  const yearMatch = normalized.match(/(?:built\s*(?:in)?\s*|constructed\s*in\s*)(\d{4})/);
  if (yearMatch) data.buildYear = parseInt(yearMatch[1]);

  // Price
  const priceMatch = normalized.match(/(?:costs?|price|rent)(?: is| of| around)?\s*(\d+)\s*(?:euros|€)?/);
  if (priceMatch) data.price = parseInt(priceMatch[1]);

  // Room size
  const sizeMatch = normalized.match(/(\d+)\s*(?:square feet|sq ft|sqft|square meters|sqm)/i);
  if (sizeMatch) data.roomSize = parseInt(sizeMatch[1]);

  // Distance
  const distanceMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(?:km|kilometers?)\s*(?:from university)?/i);
  if (distanceMatch) data.distance = distanceMatch[1];

  // Availability
  if (/\b(available|vacant|ready to move)\b/i.test(normalized)) data.isAvailable = 'yes';
  if (/\b(not available|unavailable|occupied)\b/i.test(normalized)) data.isAvailable = 'no';

  // Furnished
  if (/\b(furnished|fully furnished)\b/i.test(normalized)) data.isFurnished = 'yes';
  if (/\b(unfurnished|not furnished)\b/i.test(normalized)) data.isFurnished = 'no';

  // Type of heating
  const heatingMatch = normalized.match(/(?:central heating|electric heating|gas heating|heated with (?:a )?(\w+))/);
  if (heatingMatch) {
    const heating = heatingMatch[0].replace(/heated with /, '').trim();
    data.typeHeating = heating;
  }

  // Further features (extract list: balcony, wifi, parking, etc.)
  const features = [];
  if (/balcony/.test(normalized)) features.push("balcony");
  if (/garden/.test(normalized)) features.push("garden");
  if (/wifi|wi-fi/.test(normalized)) features.push("wifi");
  if (/parking/.test(normalized)) features.push("parking");
  if (/elevator|lift/.test(normalized)) features.push("elevator");
  if (features.length > 0) data.furtherFeatures = features.join(", ");

  // Title (fallback)
  if (!data.mainTitle) {
    const titleMatch = normalized.match(/(listing|apartment|flat|house).*?(?=with|that|has|for|\.|,)/i);
    data.mainTitle = titleMatch ? `Nice ${titleMatch[0]}` : "New Listing";
  }
  
  // Description fallback: use entire text if nothing else
  if (!data.description) data.description = normalized.trim();
  // Compose subTitle intelligently from known fields
  const subtitleParts = [];

  if (data.numberRooms) subtitleParts.push(`${data.numberRooms} room${data.numberRooms > 1 ? 's' : ''}`);
  if (data.isFurnished === true) subtitleParts.push("fully furnished");
  if (data.distance) subtitleParts.push(`${data.distance} km from university`);
  if (data.furtherFeatures) subtitleParts.push(data.furtherFeatures);
  if (data.typeHeating) subtitleParts.push(`${data.typeHeating} heating`);

  data.subTitle = subtitleParts.join(", ");
  return data;
}