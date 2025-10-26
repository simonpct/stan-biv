import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight dark:text-zinc-50">
        Affichage des temps de passage du bus
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Crée ta propre Borne d’Informations Voyageurs (BIV) depuis chez toi !
        Choisis l’arrêt, les lignes, la direction, et même le mode d’affichage.
      </p>
      <Link href="/configure/network" className="mt-4">
        <Button>Configurer ma BIV</Button>
      </Link>
    </>
  );
}
