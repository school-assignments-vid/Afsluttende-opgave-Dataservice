import { Navbar } from "@/components/public/navbar";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <div className="pt-20 flex min-h-screen container mx-auto flex-col gap-4">{children}</div>
    </>
  );
}
