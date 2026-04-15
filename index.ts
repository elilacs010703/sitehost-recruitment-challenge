const API_KEY = "h523hDtETbkJ3nSJL323hjYLXbCyDaRZ";
const BASE_URL = "https://api.recruitment.shq.nz";
const CLIENT_ID = 100;

type Zone = {
  name: string;
  uri: string;
};

type Domain = {
  name: string;
  zones?: Zone[];
};

type DNSRecord = {
  id?: string;
  name?: string;
  type?: string;
  content?: string;
  ttl?: string;
  prio?: string;
  change_date?: string;
  state?: string;
};

async function getDomains(clientId: number): Promise<unknown> {
  const response = await fetch(
    `${BASE_URL}/domains/${clientId}?api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch domains: ${response.status}`);
  }

  return response.json();
}

async function getZoneRecords(zoneId: number): Promise<unknown> {
  const response = await fetch(
    `${BASE_URL}/zones/${zoneId}?api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch zone ${zoneId}: ${response.status}`);
  }

  return response.json();
}

function extractDomains(data: any): Domain[] {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.domains)) return data.domains;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

function extractRecords(data: any): DNSRecord[] {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.records)) return data.records;
  if (Array.isArray(data?.dns_records)) return data.dns_records;
  return [];
}

function getZoneIdFromUri(uri: string): number | undefined {
  const match = uri.match(/\/zones\/(\d+)$/);
  return match ? Number(match[1]) : undefined;
}

function formatRecord(record: DNSRecord): string {
  const base = `      - Type: ${record.type ?? "N/A"}, Name: ${record.name ?? "N/A"}, Content: ${record.content ?? "N/A"}`;

  if (record.type === "MX") {
    return `${base}, Priority: ${record.prio ?? "N/A"}, TTL: ${record.ttl ?? "N/A"}`;
  }

  return `${base}, TTL: ${record.ttl ?? "N/A"}`;
}

async function main(): Promise<void> {
  try {
    const domainsData = await getDomains(CLIENT_ID);
    const domains = extractDomains(domainsData);

    if (domains.length === 0) {
      console.log("No domains found.");
      return;
    }

    console.log(`Domains for client ${CLIENT_ID}:\n`);

    for (const domain of domains) {
      console.log(`Domain: ${domain.name}`);

      if (!domain.zones || domain.zones.length === 0) {
        console.log("  No zones found.\n");
        continue;
      }

      for (const zone of domain.zones) {
        const zoneId = getZoneIdFromUri(zone.uri);

        console.log(`  Zone: ${zone.name}`);

        if (!zoneId) {
          console.log(`    Could not extract zone ID from URI: ${zone.uri}`);
          continue;
        }

        const zoneData = await getZoneRecords(zoneId);
        const records = extractRecords(zoneData);

        if (records.length === 0) {
          console.log("    No DNS records found.");
          continue;
        }

        console.log("    DNS Records:");
        for (const record of records) {
          console.log(formatRecord(record));
        }
      }

      console.log("");
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

main();