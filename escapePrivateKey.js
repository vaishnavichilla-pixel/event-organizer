// escapePrivateKey.js
module.exports = function escapePrivateKey(key) {
  // Replace literal \n with actual newline characters
  return key.replace(/\\n/g, '\n');
};

