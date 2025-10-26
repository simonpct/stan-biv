"use server";

export interface Line {
  id: string;
  name: string;
  code: string;
  color: string;
  text_color: string;
}

export interface StopArea {
  id: string;
  name: string;
  label: string;
  lines: Line[];
}

export interface Stop {
  id: string;
  name: string;
  quality: number;
  stop_area: StopArea;
}

export interface NavitiaResponse {
  pt_objects: Stop[];
}

export async function searchStops(query: string): Promise<Stop[]> {
  if (!query || query.length < 2) {
    return [];
  }

  try {
    const url = new URL("https://api.navitia.io/v1/coverage/fr-ne-nancy/pt_objects");
    url.searchParams.append("q", query);
    url.searchParams.append("items_per_page", "20");
    url.searchParams.append("type[]", "stop_area");
    url.searchParams.append("depth", "3");

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: "Basic OGQyOGY0MmYtMTc2Yy00MzRiLTg0YTAtYjg1MmVlZWMyNTIwOg==",
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Navitia API error:", response.status, response.statusText);
      return [];
    }

    const data: NavitiaResponse = await response.json();

    // Filter only stop_area types and sort by quality
    return data.pt_objects
      .filter((obj) => obj.stop_area)
      .sort((a, b) => (b.quality || 0) - (a.quality || 0));
  } catch (error) {
    console.error("Error fetching stops:", error);
    return [];
  }
}
