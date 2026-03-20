/**
 * Phishing URL Detection Logic
 * 
 * This module provides heuristic-based analysis of URLs to identify potential phishing attempts.
 */

// List of keywords commonly used in phishing URLs
const SUSPICIOUS_KEYWORDS = [
  'login', 'verify', 'bank', 'free', 'update', 'secure', 'account',
  'billing', 'signin', 'wp-admin', 'pay', 'confirm', 'validation'
];

/**
 * Checks if the URL uses HTTPS.
 * @param {string} urlString 
 * @returns {boolean}
 */
export const checkHttps = (urlString) => {
  try {
    const url = new URL(urlString.startsWith('http') ? urlString : `https://${urlString}`);
    return url.protocol === 'https:';
  } catch (e) {
    return false;
  }
};

/**
 * Checks for suspicious keywords in the URL.
 * @param {string} urlString 
 * @returns {string[]} Found suspicious keywords
 */
export const findSuspiciousKeywords = (urlString) => {
  const lowerUrl = urlString.toLowerCase();
  return SUSPICIOUS_KEYWORDS.filter(keyword => lowerUrl.includes(keyword));
};

/**
 * Checks if the hostname is an IP address.
 * @param {string} urlString 
 * @returns {boolean}
 */
export const isIpAddress = (urlString) => {
  try {
    const url = new URL(urlString.startsWith('http') ? urlString : `https://${urlString}`);
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    return ipRegex.test(url.hostname);
  } catch (e) {
    return false;
  }
};

/**
 * Analyzes a URL and returns a verdict with reasons.
 * @param {string} urlString 
 * @returns {Object} Analysis result
 */
export const analyzeUrl = (urlString) => {
  if (!urlString) return null;

  const reasons = [];
  let isSuspicious = false;

  // 1. Check HTTPS
  const hasHttps = checkHttps(urlString);
  if (!hasHttps) {
    reasons.push({
      type: 'warning',
      message: 'Website does not use a secure HTTPS connection.',
      severity: 'high'
    });
    isSuspicious = true;
  }

  // 2. Check for IP Address
  if (isIpAddress(urlString)) {
    reasons.push({
      type: 'warning',
      message: 'URL uses an IP address instead of a domain name, which is common in phishing.',
      severity: 'critical'
    });
    isSuspicious = true;
  }

  // 3. Check for Suspicious Keywords
  const foundKeywords = findSuspiciousKeywords(urlString);
  if (foundKeywords.length > 0) {
    reasons.push({
      type: 'warning',
      message: `Suspicious keywords detected: ${foundKeywords.join(', ')}.`,
      severity: 'medium'
    });
    isSuspicious = true;
  }

  // 4. Check for unusual character counts or structure (simple heuristic)
  if (urlString.length > 75) {
     reasons.push({
      type: 'info',
      message: 'URL is unusually long, which can be used to hide the real domain.',
      severity: 'low'
    });
  }

  return {
    url: urlString,
    status: isSuspicious ? 'suspicious' : 'safe',
    reasons: reasons,
    score: reasons.length > 0 ? Math.min(10, reasons.length * 3) : 0
  };
};
