import { render, screen } from "@testing-library/react";
import PokemonCard from "../components/PokemonCard";
import { BrowserRouter } from "react-router-dom";

test("renders pokemon name", () => {
  render(
    <BrowserRouter>
      <PokemonCard pokemon={{ name: "pikachu" }} />
    </BrowserRouter>
  );

  expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
});