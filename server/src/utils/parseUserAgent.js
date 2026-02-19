/**
 * Lightweight user-agent parser — no external dependencies.
 * Extracts browser, OS, and a combined device string.
 */
const parseUserAgent = (uaString) => {
  if (!uaString) return { browser: 'Unknown', os: 'Unknown', device: 'Unknown' };

  let browser = 'Unknown';
  let os = 'Unknown';

  // Browser detection (order matters — Edge contains "Chrome", etc.)
  if (/Edg\/(\d+)/.test(uaString)) browser = `Edge ${RegExp.$1}`;
  else if (/OPR\/(\d+)/.test(uaString)) browser = `Opera ${RegExp.$1}`;
  else if (/Chrome\/(\d+)/.test(uaString)) browser = `Chrome ${RegExp.$1}`;
  else if (/Firefox\/(\d+)/.test(uaString)) browser = `Firefox ${RegExp.$1}`;
  else if (/Version\/(\d+).*Safari/.test(uaString)) browser = `Safari ${RegExp.$1}`;

  // OS detection
  if (/Windows NT/.test(uaString)) os = 'Windows';
  else if (/Mac OS X/.test(uaString)) os = 'macOS';
  else if (/Android/.test(uaString)) os = 'Android';
  else if (/iPhone|iPad|iPod/.test(uaString)) os = 'iOS';
  else if (/Linux/.test(uaString)) os = 'Linux';
  else if (/CrOS/.test(uaString)) os = 'ChromeOS';

  const device = `${browser} on ${os}`;

  return { browser, os, device };
};

module.exports = parseUserAgent;
