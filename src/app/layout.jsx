import '../styles/index.css'

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  title: {
    default: 'SportsBet Alert Hub',                           
    template: 'SportsBet Alert Hub | %s',                     
  },
  description: 'Get real-time sports betting alerts, halftime notifications, and community insights for NFL, rugby, hockey, and football. Join 892+ members sharing betting strategies and live game updates.',
  keywords: 'sports betting, live alerts, halftime notifications, NFL betting, rugby betting, hockey betting, football betting, betting community, real-time sports data',
  
  openGraph: {
    type: 'website',
    title: {
      default: 'SportsBet Alert Hub',                        
      template: 'SportsBet Alert Hub | %s',                 
    },
    description: 'Join the ultimate sports betting community with real-time alerts, smart analytics, and expert insights. Never miss a halftime or betting opportunity again.',
  },
}
  
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<script type="module" src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fpatriksa9172back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.8"></script>
</body>
    </html>
  )
}