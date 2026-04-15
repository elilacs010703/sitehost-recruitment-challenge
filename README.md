# API Integration Task – Domains and DNS Records

## Overview

This project retrieves a list of domains and their associated DNS records for a given client using a provided API.

The script:

1. Fetches domains for a specific client ID
2. Extracts DNS zone IDs from each domain
3. Retrieves DNS records for each zone
4. Prints the results in a readable format

---

## Tech Stack

* Node.js
* TypeScript
* ts-node
* Native fetch API (no external HTTP libraries)

---

## API Details

Base URL:

```
https://api.recruitment.shq.nz
```

Endpoints used:

* `/domains/{client_id}` → retrieves domains and zones
* `/zones/{zone_id}` → retrieves DNS records

Authentication:

* API key is passed as a query parameter: `api_key`

---

## How It Works

1. The script calls:

   ```
   /domains/100
   ```

   to retrieve all domains for the client.

2. Each domain contains zones with a `uri` field (e.g. `/zones/1`).

3. The script extracts the zone ID from the URI.

4. For each zone, it calls:

   ```
   /zones/{zone_id}
   ```

   to retrieve DNS records.

5. DNS records are formatted and printed, including:

   * Record type
   * Name
   * Content (value)
   * TTL
   * Priority (for MX records)

---

## Installation & Setup

### Requirements

* Node.js (v18 or higher recommended)

### Steps

1. Install dependencies:

   ```
   npm install
   ```

2. Run the script:

   ```
   npm start
   ```

---

## Example Output

```
Domains for client 100:

Domain: shq.nz
  Zone: recruitment.shq.nz
    DNS Records:
      - Type: A, Name: api.recruitment.shq.nz, Content: 223.165.64.38, TTL: 3600
      - Type: NS, Name: recruitment.shq.nz, Content: ns1.sitehost.co.nz, TTL: 3600
```

---

## Design Decisions

* Used TypeScript for type safety and clarity
* Kept dependencies minimal as required
* Implemented flexible parsing to handle different API response formats
* Extracted zone IDs dynamically from URI strings
* Added formatting logic for clean and readable output

---

## Notes

* The script handles cases where:

  * Domains have no zones
  * Zones have no DNS records
  * API responses vary slightly in structure

* Only built-in and minimal tools were used to keep the solution simple and maintainable.

---

## Author

Elijah Lacra
