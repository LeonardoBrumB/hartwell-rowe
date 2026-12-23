export default function NotFound() {
  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeContent: "center", textAlign: "center", padding: 24 }}>
      <h1>Page not found</h1>
      <p>That page does not exist or has moved.</p>
      <p><a href="/">Go to the home page</a></p>
    </main>
  );
}
