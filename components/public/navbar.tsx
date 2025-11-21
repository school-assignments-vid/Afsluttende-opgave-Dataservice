import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-stone-200 w-full h-16 px-4 fixed z-50">
      <div className="container bg-fuchsia-300 h-full mx-auto">
        <Link href={"/"}>Vibord</Link>
        <Link href={"/vejret"}>Vejret</Link>
      </div>
    </header>
  );
}
