SAI LAB DIAGNOSTICS — STATIC WEBSITE

Deploy: import this folder/repository into Vercel as an Other/static project.
Framework preset: Other. No build command or environment variables required.
Use the project root as the output directory (leave default). index.html is the entry point.
Keep all folders and case-sensitive filenames intact. No SPA catch-all rewrite is needed.

Local preview: from this folder run: python -m http.server 8000
Open http://localhost:8000/

Maps: existing Leaflet/CARTO/OpenStreetMap map on both homepages; internet access is required for tiles and CDN libraries. Google Maps directions links use the existing project coordinates; verify the pin with the laboratory before launch. The site also uses external Tailwind and font CDNs.

Admin: browser-local demo only. It is not secure authentication or a shared database. Do not use it for patient data. WhatsApp appointment requests depend on the visitor's WhatsApp app or web session. A secure backend is needed for production patient data and shared administration.

Before launch: verify lab address, map pin, phone, prices, translations and all medical content with the lab. Test navigation and booking on real phones.
