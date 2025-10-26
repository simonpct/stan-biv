"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getLines } from "./actions";
import { LinesSelection } from "./lines-selection";
import { useConfigureForm } from "../use-configure-form";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import type { LineGroup } from "./actions";

export default function LinesPage() {
  const { formData, isStepValid } = useConfigureForm();
  const [lines, setLines] = useState<LineGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isValid = isStepValid("routes");

  useEffect(() => {
    async function fetchLines() {
      if (formData.stopAreaId) {
        setIsLoading(true);
        try {
          const data = await getLines(formData.stopAreaId);
          setLines(data);
        } catch (error) {
          console.error("Error fetching lines:", error);
          setLines([]);
        } finally {
          setIsLoading(false);
        }
      }
    }

    fetchLines();
  }, [formData.stopAreaId]);

  if (!formData.stopAreaId) {
    return (
      <>
        <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight dark:text-zinc-50">
          Choix de la ligne
        </h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          Sélectionne d&apos;abord un arrêt.
        </p>
        <Link href="/configure/stop" className="mt-4">
          <Button>Retour</Button>
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight dark:text-zinc-50">
        Choix de la ligne
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Sélectionne la ligne et la direction pour ta BIV.
      </p>
      {isLoading ? (
        <div className="flex items-center justify-center mt-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <LinesSelection lines={lines} />
      )}
      <Link href="/configure/design" className="mt-4">
        <Button disabled={!isValid}>Suivant</Button>
      </Link>
    </>
  );
}
