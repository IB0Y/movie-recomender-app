import { render, screen } from "@testing-library/react";
import AuthForm from "../pages/Auth/components/AuthenticationForm";
import { test, expect } from "vitest";

test("renders login form correctly", () => {
  render(<AuthForm title="login" />);
  expect(screen.getByText(/login/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
});

test("renders signup form correctly", () => {
  render(<AuthForm title="signup" />);
  expect(screen.getByText(/signup/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
});
