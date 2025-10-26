"use server";

export interface StopSchedule {
  display_informations: {
    network: string;
    direction: string;
    label: string;
    color: string;
    code: string;
    text_color: string;
    commercial_mode: string;
  };
  route: {
    id: string;
    name: string;
  };
  date_times: Array<{
    date_time: string;
    base_date_time: string;
    data_freshness: string;
  }>;
  links: Array<{
    type: string;
    id: string;
  }>;
}

export interface StopSchedulesResponse {
  stop_schedules: StopSchedule[];
  disruptions?: Array<{
    id: string;
    disruption_id: string;
    severity: {
      name: string;
      effect: string;
      color: string;
    };
    messages: Array<{
      text: string;
    }>;
  }>;
}

export async function getStopSchedules(
  stopAreaId: string
): Promise<StopSchedulesResponse> {
  const url = `https://api.navitia.io/v1/coverage/fr-ne-nancy/stop_areas/${stopAreaId}/stop_schedules?disable_geojson=1&count=25`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Basic OGQyOGY0MmYtMTc2Yy00MzRiLTg0YTAtYjg1MmVlZWMyNTIwOg==",
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch stop schedules: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}
