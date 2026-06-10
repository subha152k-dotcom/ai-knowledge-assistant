import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <AppRoutes />;
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          display: "flex",
        }}
      >
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "20px",
          }}
        >
          <AppRoutes />
        </div>

      </div>
    </>
  );
}

export default App;