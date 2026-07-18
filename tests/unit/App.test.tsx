import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { App } from "../../src/App";

it("runs a real merge demo and shows field attribution", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /Merge demo/i }));
  expect(await screen.findByText(/Merged two offline browser sessions/)).toBeInTheDocument();
  expect(await screen.findByText(/browser-b/)).toBeInTheDocument();
  await waitFor(() => expect((screen.getByLabelText("Title") as HTMLInputElement).value).toMatch(/field notes/));
});

it("saves edited content into IndexedDB and reloads it", async () => {
  render(<App />);
  const title = screen.getByLabelText("Title");
  fireEvent.change(title, { target: { value: "Offline Saved Title" } });
  fireEvent.click(screen.getByRole("button", { name: /^Save$/i }));
  expect(await screen.findByText(/Saved to IndexedDB/)).toBeInTheDocument();
  fireEvent.change(title, { target: { value: "Temporary Title" } });
  fireEvent.click(screen.getByRole("button", { name: /^Load$/i }));
  await waitFor(() => expect(screen.getByDisplayValue("Offline Saved Title")).toBeInTheDocument());
});
