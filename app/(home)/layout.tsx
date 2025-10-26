import Image from "next/image";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-white font-sans">
      <main className="flex grow justify-center gap-15 w-full items-center align-middle bg-white">
        <Image
          src="/bus.svg"
          alt="Bus illustration"
          width={400}
          height={150}
          priority
        />
        <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
          {children}
        </div>
      </main>
      <footer className="mb-4 text-sm text-zinc-500 self-end mr-4">
        <a href="https://fr.freepik.com/vecteurs-libre/excursion-terrain-concept-abstrait-illustration-vectorielle-voyage-scolaire-excursion-pour-eleves-voyage-groupe-etudiants-explorant-nature-experience-culturelle-visite-processus-scolarite-activite-metaphore-abstraite_24070866.htm#fromView=search&page=1&position=25&uuid=c2a65813-b208-4338-81e5-9a3b62c1d21e&query=Illustration+pack+bus">
          Image de vectorjuice sur Freepik
        </a>
      </footer>
    </div>
  );
}
