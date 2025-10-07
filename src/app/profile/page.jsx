import ProfileSettings from '../settings/ProfileSettings';

export const metadata = {
  title: 'Profile Settings - Manage Your Account & Notifications',
  description: 'Customize your SportsBet Alert Hub profile settings. Manage email alerts, push notifications, SMS alerts, account details, and choose from Basic, Pro, or High-Roller subscription plans.',
  keywords: 'profile settings, account management, notification preferences, email alerts, push notifications, SMS alerts, subscription plans, betting alerts settings',
  
  openGraph: {
    title: 'Profile Settings - Manage Your Account & Notifications',
    description: 'Customize your SportsBet Alert Hub profile settings. Manage email alerts, push notifications, SMS alerts, account details, and choose from Basic, Pro, or High-Roller subscription plans.',
  }
}

export default function Page() {
  return <ProfileSettings />
}