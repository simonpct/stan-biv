"use server";

export interface Line {
  id: string;
  name: string;
  code: string;
  color: string;
  text_color: string;
}

export interface Route {
  id: string;
  name: string;
  direction: {
    id: string;
    name: string;
  };
}

export interface LineGroup {
  line: Line;
  routes: Route[];
}

interface NavitiaRoute {
  id: string;
  name: string;
  direction: {
    id: string;
    name: string;
  };
}

interface NavitiaLine {
  id: string;
  name: string;
  code: string;
  color: string;
  text_color: string;
  routes?: NavitiaRoute[];
}

interface NavitiaLinesResponse {
  lines: NavitiaLine[];
}

export async function getLines(stopAreaId: string): Promise<LineGroup[]> {
  try {
    const url = `https://api.navitia.io/v1/coverage/fr-ne-nancy/stop_areas/${stopAreaId}/lines`;

    const response = await fetch(url, {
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

    const data: NavitiaLinesResponse = await response.json();

    // Fetch routes for each line
    const lineGroups = await Promise.all(
      data.lines.map(async (line) => {
        const routes = await getRoutesForLine(line.id);
        return {
          line: {
            id: line.id,
            name: line.name,
            code: line.code,
            color: line.color,
            text_color: line.text_color,
          },
          routes,
        };
      })
    );

    return lineGroups;
  } catch (error) {
    console.error("Error fetching lines:", error);
    return [];
  }
}

async function getRoutesForLine(lineId: string): Promise<Route[]> {
  try {
    const url = `https://api.navitia.io/v1/coverage/fr-ne-nancy/lines/${lineId}/routes`;

    const response = await fetch(url, {
      headers: {
        Authorization: "Basic OGQyOGY0MmYtMTc2Yy00MzRiLTg0YTAtYjg1MmVlZWMyNTIwOg==",
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data: { routes: NavitiaRoute[] } = await response.json();

    // The /lines endpoint already filters lines that serve the stop area
    // so all routes from these lines are relevant
    return data.routes;
  } catch (error) {
    console.error("Error fetching routes for line:", lineId, error);
    return [];
  }
}
