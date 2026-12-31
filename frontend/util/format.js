const pad = (number) => String(number).padStart(2, "0");

// seconds => 1:05:09 or 5:09
export const formatTime = (seconds) => {
  const total = Math.round(seconds || 0);
  const hour = Math.floor(total / 3600);
  const min = Math.floor((total % 3600) / 60);
  const sec = pad(total % 60);
  return hour >= 1 ? `${hour}:${pad(min)}:${sec}` : `${min}:${sec}`;
};

// Reads the calendar day only, so time zones can't shift it
const toDate = (string) => {
  const [year, month, day] = string.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const formatDate = (string, options) =>
  string ? toDate(string).toLocaleDateString("en-US", options) : "";
