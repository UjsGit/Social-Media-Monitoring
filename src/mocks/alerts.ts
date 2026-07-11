import { Alert } from '../types/api';

const alertTitles = [
  'Mass Data Leak Detected',
  'Coordinated Bot Activity',
  'Keyword Threshold Exceeded',
  'Ransomware Campaign Identified',
  'Credential Leak on Dark Forum',
  'Brand Impersonation Domain Registered',
  'Mass Phishing Campaign targeting employees',
  'Coordinated Hashtag Activity in region',
  'Deepfake Media Detected (CEO)',
  'Dark Web Mention of internal server',
  'Suspicious Account Cluster forming',
  'API Rate Limit Exceeded by untrusted IPs',
  'Unusual login patterns detected',
  'Zero-day exploit chatter spike',
  'Source code leak detected on GitHub',
  'Executive physical threat identified',
  'DDoS attack organizing against main portal',
  'Malware payload delivery via Telegram',
  'Insider threat indicators on Reddit',
  'VIP doxxing attempt'
];

const sources = ['darkweb', 'twitter', 'telegram', 'github', 'reddit'];
const severities: ('critical' | 'high' | 'medium' | 'low')[] = ['critical', 'high', 'medium', 'low'];
const statuses: ('new' | 'acknowledged' | 'investigating' | 'resolved')[] = ['new', 'acknowledged', 'investigating', 'resolved'];

export const generateMockAlerts = (count: number): Alert[] => {
  const alerts: Alert[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const title = alertTitles[i % alertTitles.length];
    const source = sources[Math.floor(Math.random() * sources.length)];
    
    // Assign severity logically based on keywords
    let severity: 'critical' | 'high' | 'medium' | 'low' = 'low';
    if (title.toLowerCase().includes('leak') || title.toLowerCase().includes('ransomware') || title.toLowerCase().includes('zero-day')) {
      severity = 'critical';
    } else if (title.toLowerCase().includes('bot') || title.toLowerCase().includes('phishing') || title.toLowerCase().includes('deepfake')) {
      severity = 'high';
    } else if (title.toLowerCase().includes('threshold') || title.toLowerCase().includes('cluster')) {
      severity = 'medium';
    }

    const timestamp = now - Math.floor(Math.random() * 12 * 60 * 60 * 1000); // last 12 hours
    const date = new Date(timestamp);
    const timeStr = `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')} Z`;
    
    alerts.push({
      id: `ALT-${1000 + i}`,
      title,
      description: `Automated detection system flagged activity related to ${title.toLowerCase()}. Immediate investigation recommended.`,
      severity,
      source,
      time: timeStr,
      timestamp,
      status: statuses[Math.floor(Math.random() * statuses.length)]
    });
  }

  return alerts.sort((a, b) => b.timestamp - a.timestamp);
};

export const mockAlerts = generateMockAlerts(20);
