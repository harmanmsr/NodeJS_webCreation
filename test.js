const NodeGeocoder = require('node-geocoder');

// Setup geocoder with OpenStreetMap
const options = {
  provider: 'openstreetmap'
};

const geocoder = NodeGeocoder(options);

// Sample address
const lat = 37.4224764;
const lng = -122.0842499;

geocoder.reverse({ lat, lon: lng })
  .then(res => console.log(res[0]))
  .catch(err => console.error(err));

async function getCoordinates(address) {
  try {
    const res = await geocoder.geocode(address);
    console.log(res[0]);
    // Output includes: latitude, longitude, country, city, etc.
  } catch (err) {
    console.error('Geocoding error:', err);
  }
}

getCoordinates(address);