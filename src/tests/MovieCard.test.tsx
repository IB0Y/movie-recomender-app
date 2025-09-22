
import { test, expect, describe } from "vitest";
import { render, screen } from "@testing-library/react";
import MovieCard from "../components/MovieCard";
import { vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe("MovieCard", () => {
  test("renders movie title and image", () => {
    const movie = {
      id: "1",
      title: "Inception",
      poster_path: "/inception.jpg",
    };

    render(
        <AuthProvider>
       <MovieCard movie={movie} />
      </AuthProvider>
    );

    expect(screen.getByText("Inception")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", "/inception.jpg");
  });
});
