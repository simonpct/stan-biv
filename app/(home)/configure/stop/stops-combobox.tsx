"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { searchStops, type Stop } from "./actions";
import { useConfigureForm } from "../use-configure-form";

export function StopsCombobox() {
  const { formData, setStop } = useConfigureForm();
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(formData.stopAreaId || "");
  const [selectedStop, setSelectedStop] = React.useState<Stop | null>(formData.stop);
  const [stops, setStops] = React.useState<Stop[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  // Debounced search effect
  React.useEffect(() => {
    const delayTimer = setTimeout(async () => {
      if (searchQuery.length >= 2) {
        setIsLoading(true);
        try {
          const results = await searchStops(searchQuery);
          setStops(results);
        } catch (error) {
          console.error("Error searching stops:", error);
          setStops([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setStops([]);
      }
    }, 300);

    return () => clearTimeout(delayTimer);
  }, [searchQuery]);

  const handleSelect = (stopId: string) => {
    const stop = stops.find((s) => s.id === stopId);
    if (stop) {
      const newValue = stopId === value ? "" : stopId;
      const newStop = stopId === value ? null : stop;
      setValue(newValue);
      setSelectedStop(newStop);
      if (newStop) {
        setStop(stop.stop_area.id, newStop);
      }
      setOpen(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[400px] justify-between"
        >
          {selectedStop ? (
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="truncate">{selectedStop.name}</span>
              {selectedStop.stop_area.lines && selectedStop.stop_area.lines.length > 0 && (
                <div className="flex gap-1 shrink-0">
                  {selectedStop.stop_area.lines.slice(0, 3).map((line) => (
                    <Badge
                      key={line.id}
                      className="text-xs px-1.5 py-0"
                      style={{
                        backgroundColor: `#${line.color}`,
                        color: `#${line.text_color}`,
                      }}
                    >
                      {line.code}
                    </Badge>
                  ))}
                  {selectedStop.stop_area.lines.length > 3 && (
                    <Badge variant="secondary" className="text-xs px-1.5 py-0">
                      +{selectedStop.stop_area.lines.length - 3}
                    </Badge>
                  )}
                </div>
              )}
            </div>
          ) : (
            "Rechercher un arrêt..."
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Rechercher un arrêt..."
            className="h-9"
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            {isLoading && (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="ml-2 text-sm text-muted-foreground">Recherche...</span>
              </div>
            )}
            {!isLoading && searchQuery.length < 2 && (
              <CommandEmpty>Entrez au moins 2 caractères pour rechercher.</CommandEmpty>
            )}
            {!isLoading && searchQuery.length >= 2 && stops.length === 0 && (
              <CommandEmpty>Aucun arrêt trouvé.</CommandEmpty>
            )}
            {!isLoading && stops.length > 0 && (
              <CommandGroup>
                {stops.map((stop) => (
                  <CommandItem
                    key={stop.id}
                    value={stop.id}
                    onSelect={handleSelect}
                    className="flex items-center justify-between"
                  >
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <span className="truncate">{stop.name}</span>
                      {stop.stop_area.lines && stop.stop_area.lines.length > 0 && (
                        <div className="flex gap-1 flex-wrap">
                          {stop.stop_area.lines.map((line) => (
                            <Badge
                              key={line.id}
                              className="text-xs px-1.5 py-0"
                              style={{
                                backgroundColor: `#${line.color}`,
                                color: `#${line.text_color}`,
                              }}
                            >
                              {line.code}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <Check
                      className={cn(
                        "ml-2 h-4 w-4 shrink-0",
                        value === stop.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
