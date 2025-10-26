"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LineGroup } from "./actions";
import { useConfigureForm } from "../use-configure-form";

interface LinesSelectionProps {
  lines: LineGroup[];
}

export function LinesSelection({ lines }: LinesSelectionProps) {
  const { formData, setRoutes } = useConfigureForm();
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>(formData.routes);

  // Update form data when selected routes change
  useEffect(() => {
    setRoutes(selectedRoutes);
  }, [selectedRoutes, setRoutes]);

  return (
    <div className="w-full flex flex-col mt-4">
      {lines.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Aucune ligne trouvée pour cet arrêt.
        </p>
      )}
      {lines.map((lineGroup) =>
        lineGroup.routes.map((route) => (
          <button
            key={route.id}
            onClick={() =>
              setSelectedRoutes((prev) => {
                if (prev.includes(route.id)) {
                  return prev.filter((id) => id !== route.id);
                } else {
                  return [...prev, route.id];
                }
              })
            }
            className={
              "w-full flex items-center gap-3 p-1 rounded-md hover:bg-accent transition-colors"
            }
          >
            <div
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full border-2",
                selectedRoutes.includes(route.id)
                  ? "border-primary bg-primary"
                  : "border-muted-foreground"
              )}
            >
              {selectedRoutes.includes(route.id) && (
                <Check className="h-3 w-3 text-primary-foreground" />
              )}
            </div>
            <div className="flex min-w-0 items-center gap-3">
              <div className="text-sm text-muted-foreground truncate">
                <Badge
                  className="text-base px-3 py-1"
                  style={{
                    backgroundColor: `#${lineGroup.line.color}`,
                    color: `#${lineGroup.line.text_color}`,
                  }}
                >
                  {lineGroup.line.code}
                </Badge>
              </div>
              <div className="font-medium">{route.name}</div>
            </div>
          </button>
        ))
      )}
    </div>
  );
}
