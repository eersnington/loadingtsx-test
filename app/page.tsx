import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Home Page (Static)</h1>
      <Link href="/dashboard" className="hover:underline">
        Go to Dashboard
      </Link>
    </div>
  );
}
