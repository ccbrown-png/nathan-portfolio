import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <h1 className="font-display text-4xl font-semibold [font-stretch:110%]">Nothing on this part of the belt.</h1>
      <p className="mt-4 text-lg">
        That page does not exist.{" "}
        <Link href="/#work" className="text-link font-display">
          See the case studies
        </Link>{" "}
        instead.
      </p>
    </div>
  );
}
