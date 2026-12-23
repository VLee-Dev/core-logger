function logInfo(message) {
  const timestamp = new Date().toISOString();
  console.log(`[INFO] [$DIL1] $DIL2`);
}


function logError(message) {
const timestamp = new Date().toISOString();
console.error([ERROR] [$DIL0] $DIL1);
}

module.exports = { logInfo, logError };
