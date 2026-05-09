# 🌐 Multi-Language Support (i18n)

## Overview
Support Hindi + English (and more languages) across the entire website and dashboards using react-i18next.

## Package: `react-i18next` + `i18next`

## Structure
```
src/locales/
├── en/
│   ├── common.json     # Shared strings
│   ├── services.json   # Service names & descriptions
│   ├── landing.json    # Landing page content
│   └── dashboard.json  # Dashboard strings
├── hi/
│   ├── common.json
│   ├── services.json
│   ├── landing.json
│   └── dashboard.json
```

## Example
```json
// en/common.json
{ "bookNow": "Book Now", "services": "Services", "gallery": "Gallery" }

// hi/common.json
{ "bookNow": "अभी बुक करें", "services": "सेवाएं", "gallery": "गैलरी" }
```

## UI: Language switcher dropdown in Header (🇬🇧 EN / 🇮🇳 हिंदी)

## Estimated Time: 2 days
