import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import type { DocumentRecord } from "../api/types";
import { DocumentTable } from "../components/DocumentTable";

const document: DocumentRecord = {
  id: "doc1",
  title: "Updated syllabus",
  filename: "syllabus.pdf",
  size_bytes: 100,
  doc_type: "syllabus",
  department: null,
  semester: null,
  status: "ready",
  progress: 100,
  error_message: null,
  page_count: 1,
  uploader_id: null,
  superseded_by_id: "doc2",
  uploaded_at: "2026-12-01T00:00:00Z",
};

afterEach(() => {
  vi.restoreAllMocks();
});

it("retains each scope's caption, column, and status presentation", () => {
  const actions = { onReingest: vi.fn(), onDelete: vi.fn() };
  const { rerender } = render(<DocumentTable documents={[document]} scope="all" {...actions} />);
  expect(screen.getByRole("table", { name: "All documents" })).toBeInTheDocument();
  expect(screen.getByRole("columnheader", { name: "Department" })).toBeInTheDocument();
  expect(screen.getByText("College-wide")).toBeInTheDocument();
  expect(screen.getByText("superseded")).toBeInTheDocument();
  expect(screen.getByText("ready")).toBeInTheDocument();

  rerender(<DocumentTable documents={[document]} scope="mine" formatStatus={() => "Ready"} {...actions} />);
  expect(screen.getByRole("table", { name: "My documents" })).toBeInTheDocument();
  expect(screen.getByRole("columnheader", { name: "Type" })).toBeInTheDocument();
  expect(screen.queryByText("superseded")).toBeNull();
  expect(screen.getByText("Ready")).toBeInTheDocument();
});

it("re-ingests by ID and deletes only after confirmation", () => {
  const onReingest = vi.fn();
  const onDelete = vi.fn();
  const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
  render(<DocumentTable documents={[document]} scope="all" onReingest={onReingest} onDelete={onDelete} />);
  fireEvent.click(screen.getByRole("button", { name: "Re-ingest Updated syllabus" }));
  expect(onReingest).toHaveBeenCalledWith("doc1");

  const remove = screen.getByRole("button", { name: "Delete Updated syllabus" });
  fireEvent.click(remove);
  expect(onDelete).not.toHaveBeenCalled();
  fireEvent.click(remove);
  expect(confirm).toHaveBeenCalledWith('Delete "Updated syllabus"?');
  expect(onDelete).toHaveBeenCalledWith("doc1");
});
