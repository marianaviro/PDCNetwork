/**
 * Lat/lng coordinates for Latin American countries.
 * Uses approximate geographic centers or capitals, with slight offsets
 * for closely positioned neighbors to avoid bubble overlap.
 */
export const COUNTRY_COORDINATES = {
  'Argentina':            { lat: -36.00, lng: -64.00 },
  'Bolivia':              { lat: -16.50, lng: -65.00 },
  'Brasil':               { lat: -10.00, lng: -52.00 },
  'Chile':                { lat: -33.45, lng: -71.50 },
  'Colombia':             { lat: 4.50,   lng: -73.00 },
  'Costa Rica':           { lat: 10.00,  lng: -84.00 },
  'Cuba':                 { lat: 22.00,  lng: -79.50 },
  'Ecuador':              { lat: -1.50,  lng: -78.50 },
  'El Salvador':          { lat: 13.80,  lng: -89.00 },
  'Guatemala':            { lat: 15.50,  lng: -90.50 },
  'Honduras':             { lat: 14.50,  lng: -87.00 },
  'México':               { lat: 23.50,  lng: -102.00 },
  'Nicaragua':            { lat: 12.80,  lng: -85.00 },
  'Panamá':               { lat: 8.50,   lng: -80.00 },
  'Paraguay':             { lat: -23.00, lng: -58.50 },
  'Perú':                 { lat: -10.00, lng: -76.00 },
  'Puerto Rico':          { lat: 18.25,  lng: -66.50 },
  'República Dominicana': { lat: 19.00,  lng: -70.00 },
  'Uruguay':              { lat: -33.00, lng: -56.00 },
  'Venezuela':            { lat: 7.00,   lng: -66.00 },
};

export const VALID_COUNTRIES = Object.keys(COUNTRY_COORDINATES);
