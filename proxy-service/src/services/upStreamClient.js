const axios = require("axios");

module.exports = async function callUpstream(url) {
  return axios.get(url, { timeout: 3000 });
};
