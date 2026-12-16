ICT website replacement files

Replace in the NEW ICT GitHub repository only: index.html, interactive-curriculum.html, view.html, data.js, sidebar.html. Keep sidebar.js as provided.

Also upload ict-curriculum.csv as a local backup.

The site first loads the published Google Sheets CSV. If unavailable it loads ict-curriculum.csv. The public CSV should have the 23 exact header names in the spreadsheet.

Existing maths-specific pages and sidebar links have deliberately been left out of the new navigation until they are adapted. Keep logo.png if available.

To test locally, use an HTTP server (not file://), since fetch() requires HTTP.
