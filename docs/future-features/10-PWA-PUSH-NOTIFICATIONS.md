# 📱 PWA (Progressive Web App) + Push Notifications

## Overview
Convert the website into a PWA so customers can "install" it on their phone like a native app, with offline access and push notifications for booking reminders.

## Features
1. **Installable**: "Add to Home Screen" prompt on mobile
2. **Offline Access**: Service worker caches static assets
3. **Push Notifications**: Booking reminders, offers, status updates
4. **Fast Loading**: Pre-cached assets load instantly

## Files Required
```
public/
├── manifest.json          # App metadata (name, icons, colors)
├── sw.js                  # Service worker
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── icon-maskable.png
```

### manifest.json
```json
{
  "name": "Parlor Didii - Beauty Salon",
  "short_name": "Parlor Didii",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#EC407A",
  "background_color": "#FCE4EC",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

## Push Notification Flow
1. User grants permission on first visit
2. Backend saves subscription endpoint (web-push)
3. When booking status changes → send push notification
4. Package: `web-push` (backend), browser Push API (frontend)

## Packages
```json
// Backend
"web-push": "^3.6.0"

// Frontend (Vite plugin)
"vite-plugin-pwa": "^0.17.0"
```

## Estimated Time: 2 days
