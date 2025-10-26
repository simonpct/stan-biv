"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { StopsCombobox } from "./stops-combobox";
import { useConfigureForm } from "../use-configure-form";

export default function StopPage() {
  const { isStepValid } = useConfigureForm();
  const isValid = isStepValid("stop");

  return (
    <>
      <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight dark:text-zinc-50">
        Choix de l&apos;arrêt
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Choisis l&apos;arrêt de bus pour lequel tu souhaites configurer ta BIV.
      </p>
      <StopsCombobox />
      <Link href="/configure/lines" className="mt-4">
        <Button disabled={!isValid}>Suivant</Button>
      </Link>
    </>
  );
}
