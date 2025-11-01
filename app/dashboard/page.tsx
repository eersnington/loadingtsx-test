import Link from "next/link";

export const dynamic = "force-dynamic";

async function fetchData() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return { message: "Data loaded from server" };
}

export default async function Dashboard() {
  const data = await fetchData();

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard (Dynamic)</h1>
      <p>{data.message}</p>
      <Link href="/" className="hover:underline">
        Back to Home
      </Link>
    </div>
  );
}
