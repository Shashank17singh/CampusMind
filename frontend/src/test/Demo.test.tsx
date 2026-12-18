import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";

import { App } from "../App";
import { refreshAccessToken } from "../api/client";

vi.mock("../api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../api/client")>()),
  refreshAccessToken: vi.fn().mockRejectedValue(new Error("No session")),
}));

it("lets a guest try a sample answer and checklist without restoring a session", async () => {
  render(
    <MemoryRouter initialEntries={["/demo"]}>
      <App />
    </MemoryRouter>,
  );

  expect(await screen.findByRole("heading", { name: "CampusMind guest demo" })).toBeInTheDocument();
  expect(screen.queryByText(/Friday at 5 p.m./)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "When is the research proposal due?" }));
  expect(screen.getByText(/Friday at 5 p.m./)).toBeInTheDocument();

  const task = screen.getByRole("checkbox", { name: "Choose a research topic" });
  fireEvent.click(task);
  expect(task).toBeChecked();
  expect(refreshAccessToken).not.toHaveBeenCalled();
});
