import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import MovieCard from "../components/MovieCard";
import { BrowserRouter } from "react-router-dom";

describe("MovieCard", () => {
  it("renders movie title", () => {
    const mockMovie = {
      id: 1,
      title: "The Lion King",
      poster_path: "/test.jpg",
      overview: "A movie about lions",
      release_date: "1994-06-24",
      vote_average: 8.5,
      genres: ["Animation", "Adventure"]
    };

    render(
      <BrowserRouter>
        <MovieCard movie={mockMovie} />
      </BrowserRouter>
    );

    const element = screen.getByText(/The Lion King/i);
    expect(element).toBeTruthy();
  });
});