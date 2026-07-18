import { render, screen } from "@testing-library/react";
import { App } from "../../src/App";

it("renders the product identity", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "CRDTCraft CMS" })).toBeInTheDocument();
});
