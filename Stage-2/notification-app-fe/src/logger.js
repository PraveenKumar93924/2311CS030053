export const logInfo = (message) => {
  console.log(
    `[INFO] ${new Date().toLocaleString()} - ${message}`
  );
};

export const logError = (message) => {
  console.error(
    `[ERROR] ${new Date().toLocaleString()} - ${message}`
  );
};

export const logWarning = (message) => {
  console.warn(
    `[WARNING] ${new Date().toLocaleString()} - ${message}`
  );
};