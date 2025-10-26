"use client";

import { Button } from "@/components/ui/button";
import { CardsSelect } from "./cards-select";
import { useConfigureForm } from "../use-configure-form";

export default function DesignPage() {
  const { isStepValid, completeConfiguration } = useConfigureForm();
  const isValid = isStepValid("design");

  return (
    <>
      <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight dark:text-zinc-50">
        Choix du design
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Choisis le design d&apos;affichage pour ta BIV.
      </p>
      <CardsSelect />
      <div className="mt-4">
        <Button disabled={!isValid} onClick={completeConfiguration}>
          Terminer
        </Button>
      </div>
    </>
  );
}
