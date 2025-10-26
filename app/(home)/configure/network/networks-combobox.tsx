"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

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
import { networks } from "../../../networks";
import Image from "next/image";
import { useConfigureForm } from "../use-configure-form";

export function NetworkCombobox() {
  const { formData, setNetwork } = useConfigureForm();
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(formData.network || "");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value && (
            <div className="flex items-center">
              <Image
                src={
                  networks.find((network) => network.id === value)?.logo || ""
                }
                alt={`${
                  networks.find((network) => network.id === value)?.name || ""
                } logo`}
                width={20}
                height={20}
                className="mr-2"
              />
              {networks.find((network) => network.id === value)?.name}
            </div>
          )}
          {!value && "Sélectionner un réseau..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Recherche..." className="h-9" />
          <CommandList>
            <CommandEmpty>Aucun réseau trouvé.</CommandEmpty>
            <CommandGroup>
              {networks.map((network) => (
                <CommandItem
                  key={network.id}
                  value={network.id}
                  onSelect={(currentValue) => {
                    const newValue = currentValue === value ? "" : currentValue;
                    setValue(newValue);
                    if (newValue) {
                      setNetwork(newValue);
                    }
                    setOpen(false);
                  }}
                  className="flex items-center"
                >
                  <Image
                    src={network.logo}
                    alt={`${network.name} logo`}
                    width={20}
                    height={20}
                    className="mr-1"
                  />
                  {network.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === network.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
