import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type React from "react";
import Header from "./components/header";
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import PokemonDetails from "./pages/PokemonDetails";

const App: React.FC = () => {
  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Header />
        <main className="h-full w-full max-w-[1280px] mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/poke-details/:name" element={<PokemonDetails />} />
          </Routes>
        </main>
      </QueryClientProvider>
    </>
  );
};

export default App;
