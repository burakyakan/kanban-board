import { Analytics } from "@vercel/analytics/react";
import KanbanBoard from "./components/KanbanBoard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";

function App() {
  const isHome = window.location.pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {isHome ? <KanbanBoard /> : <NotFound />}
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;