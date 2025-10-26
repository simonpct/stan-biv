"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { getStopSchedules, type StopSchedule } from "./actions";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

function DisplayContent() {
  const searchParams = useSearchParams();

  const network = searchParams.get("network");
  const stop = searchParams.get("stop");
  const routes = searchParams.get("routes")?.split(",") || [];
  const design = searchParams.get("design");

  const [schedules, setSchedules] = useState<StopSchedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSchedules() {
      if (!stop) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const data = await getStopSchedules(stop);

        // Filter schedules by selected routes if routes are specified
        let filteredSchedules = data.stop_schedules || [];
        if (routes.length > 0) {
          filteredSchedules = filteredSchedules.filter((schedule) =>
            routes.includes(schedule.route.id)
          );
        }

        setSchedules(filteredSchedules);
        setError(null);
      } catch (err) {
        console.error("Error fetching schedules:", err);
        setError("Impossible de charger les horaires");
      } finally {
        setIsLoading(false);
      }
    }

    fetchSchedules();

    // Refresh every 30 seconds
    const interval = setInterval(fetchSchedules, 30000);
    return () => clearInterval(interval);
  }, [stop, routes.join(",")]);

  // Format date time to display
  const formatDateTime = (dateTimeStr: string) => {
    const year = parseInt(dateTimeStr.substring(0, 4));
    const month = parseInt(dateTimeStr.substring(4, 6)) - 1;
    const day = parseInt(dateTimeStr.substring(6, 8));
    const hour = parseInt(dateTimeStr.substring(9, 11));
    const minute = parseInt(dateTimeStr.substring(11, 13));

    const date = new Date(year, month, day, hour, minute);
    const now = new Date();
    const diffMinutes = Math.floor((date.getTime() - now.getTime()) / 60000);

    if (diffMinutes < 1) return "Imminent";
    if (diffMinutes < 60) return `${diffMinutes} min`;

    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
  };

  if (!stop) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-semibold mb-6">Aucune configuration</h1>
        <p className="text-muted-foreground">Veuillez configurer votre BIV</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8">Prochains passages</h1>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-12 w-12 animate-spin" />
        </div>
      ) : error ? (
        <div className="text-red-500 text-center py-12">{error}</div>
      ) : schedules.length === 0 ? (
        <div className="text-muted-foreground text-center py-12">
          Aucun horaire disponible
        </div>
      ) : (
        <div className="space-y-6">
          {schedules.map((schedule, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <Badge
                  className="text-2xl px-4 py-2"
                  style={{
                    backgroundColor: `#${schedule.display_informations.color}`,
                    color: `#${schedule.display_informations.text_color}`,
                  }}
                >
                  {schedule.display_informations.code}
                </Badge>
                <div className="flex-1">
                  <div className="font-semibold text-xl">
                    {schedule.display_informations.direction}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {schedule.display_informations.label}
                  </div>
                </div>
              </div>

              {schedule.date_times && schedule.date_times.length > 0 ? (
                <div className="flex gap-4 flex-wrap">
                  {schedule.date_times.slice(0, 3).map((dt, dtIndex) => (
                    <div
                      key={dtIndex}
                      className="bg-primary text-primary-foreground px-6 py-3 rounded-md text-2xl font-bold"
                    >
                      {formatDateTime(dt.date_time)}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-muted-foreground">Aucun passage prévu</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DisplayPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <DisplayContent />
    </Suspense>
  );
}
