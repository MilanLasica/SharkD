import AlertsDashboard from './AlertsDashboard';

export const metadata = {
  title: 'Sports Betting Alerts Dashboard - Live & Upcoming Halftimes',
  description: 'Track live halftimes and set notifications for upcoming matches across NFL, rugby, hockey, and football. Buy tickets for live games and customize your alert preferences with our comprehensive sports betting dashboard.',
  keywords: 'sports betting alerts, live halftimes, upcoming matches, NFL alerts, rugby betting, hockey notifications, football alerts, sports tickets, betting notifications, halftime alerts',
  
  openGraph: {
    title: 'Sports Betting Alerts Dashboard - Live & Upcoming Halftimes',
    description: 'Never miss a halftime again! Get real-time alerts for live games and set notifications for upcoming matches across all major sports leagues.',
  }
}

export default function Page() {
  return <AlertsDashboard />
}