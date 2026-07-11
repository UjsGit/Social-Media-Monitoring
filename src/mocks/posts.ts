import { Post } from '../types/api';

const sources = ['twitter', 'telegram', 'darkweb', 'reddit', 'youtube', 'mastodon', 'news', 'github', 'hacker-news'];
const risks: ('critical' | 'high' | 'medium' | 'low')[] = ['critical', 'high', 'medium', 'low'];
const locations = ['London', 'New York', 'Tokyo', 'Berlin', 'Moscow', 'Beijing', 'San Francisco', 'Toronto', 'Dubai'];

const scenarios = [
  { keyword: 'OPERATION_ZERO', content: 'DB dump available for {keyword}. Over 5M records from the recent breach.', risk: 'critical', hashtags: ['#breach', '#leak'] },
  { keyword: 'breach', content: 'We have breached the main perimeter of the target. Awaiting further instructions on the {keyword}.', risk: 'high', hashtags: ['#cyber', '#target'] },
  { keyword: 'outage', content: 'Reports coming in about a massive {keyword} at major cloud provider in the EU-central region.', risk: 'medium', hashtags: ['#cloud', '#downtime'] },
  { keyword: 'auth logs', content: 'Anyone else seeing weird spikes in {keyword} from offshore IPs?', risk: 'low', hashtags: ['#sysadmin', '#security'] },
  { keyword: 'ransomware', content: 'New strain of {keyword} detected targeting healthcare sector. Uses double extortion tactics.', risk: 'critical', hashtags: ['#malware', '#healthcare'] },
  { keyword: 'phishing', content: 'Massive {keyword} campaign detected imitating Microsoft 365 login pages.', risk: 'high', hashtags: ['#O365', '#social_engineering'] },
  { keyword: 'credentials', content: 'Found a stash of leaked {keyword} on a dark web forum belonging to finance executives.', risk: 'critical', hashtags: ['#finance', '#leak'] },
  { keyword: 'deepfake', content: 'This video of the CEO seems to be a {keyword}. The lip sync is slightly off.', risk: 'high', hashtags: ['#disinfo', '#ai'] },
  { keyword: 'botnet', content: 'Traffic analysis shows a new IoT {keyword} is forming, scanning for port 23.', risk: 'medium', hashtags: ['#iot', '#ddos'] },
  { keyword: 'zeroDay', content: 'Rumors of a new iOS {keyword} being sold for $2M on exploit brokers.', risk: 'critical', hashtags: ['#ios', '#exploit'] },
  { keyword: 'stock manipulation', content: 'Coordinated effort to pump the stock using fake news articles. Classic {keyword}.', risk: 'high', hashtags: ['#finance', '#pumpanddump'] },
  { keyword: 'CVE-2024', content: 'PoC exploit released for {keyword} in widespread VPN appliance.', risk: 'critical', hashtags: ['#cve', '#patchnow'] },
];

const authors = ['anon_892', 'Alpha_Team', '@cyber_watch', 'u/sysadmin_throwaway', 'SecurityWeekly', 'DarkOwl', 'NetSec', '@osint_expert', 'ghost_user', 'APT_tracker'];

export const generateMockPosts = (count: number): Post[] => {
  const posts: Post[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const source = sources[Math.floor(Math.random() * sources.length)];
    const risk = scenario.risk as 'critical' | 'high' | 'medium' | 'low';
    const author = authors[Math.floor(Math.random() * authors.length)];
    
    // Simulate time over the last 24 hours
    const timestamp = now - Math.floor(Math.random() * 24 * 60 * 60 * 1000);
    const date = new Date(timestamp);
    const timeStr = `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}:${String(date.getUTCSeconds()).padStart(2, '0')} Z`;

    let content = scenario.content.replace('{keyword}', scenario.keyword);
    // Add some random variation
    if (Math.random() > 0.5) content += ` Update: ${Math.floor(Math.random() * 1000)} nodes affected.`;

    posts.push({
      id: `7128-${i.toString().padStart(4, '0')}`,
      time: timeStr,
      timestamp,
      source,
      author,
      content,
      keyword: scenario.keyword,
      hashtags: scenario.hashtags,
      sentiment: (Math.random() * 2) - 1, // -1 to 1
      risk,
      location: Math.random() > 0.7 ? locations[Math.floor(Math.random() * locations.length)] : undefined,
      engagement: {
        likes: Math.floor(Math.random() * 5000),
        shares: Math.floor(Math.random() * 1000),
        comments: Math.floor(Math.random() * 500),
        views: Math.floor(Math.random() * 50000),
      }
    });
  }

  // Sort by timestamp descending
  return posts.sort((a, b) => b.timestamp - a.timestamp);
};

// Generate 85 posts statically to act as our database
export const mockPosts = generateMockPosts(85);
