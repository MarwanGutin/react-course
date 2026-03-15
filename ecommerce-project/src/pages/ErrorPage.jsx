import { Header } from "../components/Header";

export function ErrorPage() {
  return (
    <>
      <Header />
      <div
        style={{
          padding: "100px",
          fontSize: "32px",
          color: "red",
          backgroundColor: "yellow", // Neon test
          textAlign: "center",
          minHeight: "200px",
        }}
      >
        Error page not found! 🎉 {/* Extra emoji test */}
      </div>
    </>
  );
}
