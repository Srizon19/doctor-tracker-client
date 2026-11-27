async function getHealth() {
  console.log("fetching data......")
  const res = await fetch('https://doctor-tracker-server-f5ip.onrender.com/api/health', { cache: 'no-store' });
  return res.json();
}

export default async function Home() {
  const health = await getHealth();
  return (
    <main style={{ padding: 40, fontFamily: 'system-ui' }}>
      <h1>Client is alive</h1>
      <pre style={{ background: '#f4f4f5', padding: 20, borderRadius: 6, color: "black" }}>
        {JSON.stringify(health, null, 2)}
      </pre>
    </main>
  );
}