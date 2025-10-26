import { ConfigureFormProvider } from "./use-configure-form";

export default function ConfigureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ConfigureFormProvider>{children}</ConfigureFormProvider>;
}
