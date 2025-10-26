"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { NetworkCombobox } from "./networks-combobox";
import { useConfigureForm } from "../use-configure-form";

export default function NetworkPage() {
  const { isStepValid } = useConfigureForm();
  const isValid = isStepValid("network");

  return (
    <>
      <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight dark:text-zinc-50">
        Choix du réseau de bus
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Choisis le réseau de bus pour lequel tu souhaites configurer ta BIV.
      </p>
      <NetworkCombobox />
      <Link href="/configure/stop" className="mt-4">
        <Button disabled={!isValid}>Suivant</Button>
      </Link>
    </>
  );
}
