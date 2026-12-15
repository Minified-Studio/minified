import Link from "next/link";
import { BraceBuddy } from "@/components/brand/brace-buddy";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <BraceBuddy expression="skeptical" className="mx-auto h-28 w-auto" />
      <h1 className="mt-8 text-4xl">404. Minified a bit too far.</h1>
      <Link href="/" className="mt-6 inline-block font-mono text-sm text-ice hover:underline">
        Back to the homepage
      </Link>
    </div>
  );
}
