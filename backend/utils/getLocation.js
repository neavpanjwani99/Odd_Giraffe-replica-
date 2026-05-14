const axios = require("axios");

const getLocationFromIP = async (ip) => {
  console.log("IP received:", ip);
  try {
    const response = await axios.get(
      `https://ipapi.co/${ip}/json/`
    );

    return {
      city: response.data.city,
      region: response.data.region,
      country: response.data.country_name,
    };
  } catch (error) {
    return {
      city: "Unknown",
      region: "Unknown",
      country: "Unknown",
    };
  }
};

module.exports = getLocationFromIP;
