// NLPProcessor.js

export function extractListingDetails(transcript) {
    const data = {};
  
    // Room count
    const roomMatch = transcript.match(/(\d+)\s*(room|rooms|bedrooms|bedroom)/i);
    if (roomMatch) data.numberRooms = parseInt(roomMatch[1]);
  
    // Build year
    const yearMatch = transcript.match(/(?:built in|constructed in)\s*(\d{4})/i);
    if (yearMatch) data.buildYear = parseInt(yearMatch[1]);
  
    // Price
    const priceMatch = transcript.match(/(?:rent|price|cost)\s*(?:is|of)?\s*(\d+)/i);
    if (priceMatch) data.price = parseInt(priceMatch[1]);
  
    // Room size
    const sizeMatch = transcript.match(/(\d+)\s*(?:square feet|sq ft|sqft|square meters|sqm)/i);
    if (sizeMatch) data.roomSize = parseInt(sizeMatch[1]);
  
    // Distance
    const distanceMatch = transcript.match(/(\d+(?:\.\d+)?)\s*(?:km|kilometers?)\s*(?:from university)?/i);
    if (distanceMatch) data.distance = distanceMatch[1];
  
    // Availability
    if (/\b(available|vacant|ready to move)\b/i.test(transcript)) data.isAvailable = 'yes';
    if (/\b(not available|unavailable|occupied)\b/i.test(transcript)) data.isAvailable = 'no';
  
    // Furnished
    if (/\b(furnished|fully furnished)\b/i.test(transcript)) data.isFurnished = 'yes';
    if (/\b(unfurnished|not furnished)\b/i.test(transcript)) data.isFurnished = 'no';
  
    // Type of heating
    const heatingMatch = transcript.match(/(?:heating|heater|heated with)\s*(\w+)/i);
    if (heatingMatch) data.typeHeating = heatingMatch[1];
  
    // Title (fallback)
    if (!data.mainTitle) {
      const titleMatch = transcript.match(/(?:listing|apartment|flat|house).*?(?=with|that|has|for|\.|,)/i);
      if (titleMatch) data.mainTitle = titleMatch[0].trim();
    }
  
    // Description fallback: use entire text if nothing else
    if (!data.description) data.description = transcript.trim();
  
    return data;
  }