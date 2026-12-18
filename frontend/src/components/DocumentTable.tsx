import type { ReactNode } from "react";

import type { DocumentRecord } from "../api/types";
import { useDocuments } from "../hooks/useDocuments";
import { Button, EmptyState, ErrorState, SkeletonRows } from "./ui";

interface DocumentTableProps {
  documents: DocumentRecord[];
  scope: "all" | "mine";
  formatStatus?: (status: DocumentRecord["status"]) => string;
  onReingest: (id: string) => void;
  onDelete: (id: string) => void;
}

export function DocumentTable({ documents, scope, formatStatus, onReingest, onDelete }: DocumentTableProps) {
  const all = scope === "all";
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <caption className="sr-only">{all ? "All documents" : "My documents"}</caption>
        <thead>
          <tr className="border-b border-rule text-left">
            <th scope="col" className="py-2 font-medium">Title</th>
            <th scope="col" className="py-2 font-medium">{all ? "Department" : "Type"}</th>
            <th scope="col" className="py-2 font-medium">Status</th>
            <th scope="col" className="py-2 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((document) => (
            <tr key={document.id} className="border-b border-rule">
              <td className="py-2 pr-3">
                {document.title}
                {all && document.superseded_by_id && <span className="ml-2 text-muted">superseded</span>}
              </td>
              <td className="py-2 pr-3">
                {all ? (document.department ?? "College-wide") : (document.doc_type ?? "Untagged")}
              </td>
              <td className="py-2 pr-3">{formatStatus?.(document.status) ?? document.status}</td>
              <td className="py-2 text-right">
                <Button variant="ghost" aria-label={`Re-ingest ${document.title}`} onClick={() => onReingest(document.id)}>
                  Re-ingest
                </Button>
                <Button
                  variant="ghost"
                  aria-label={`Delete ${document.title}`}
                  onClick={() => {
                    if (window.confirm(`Delete "${document.title}"?`)) onDelete(document.id);
                  }}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DocumentList({
  scope,
  formatStatus,
  emptyMessage,
}: Pick<DocumentTableProps, "scope" | "formatStatus"> & { emptyMessage?: ReactNode }) {
  const { documents, reingest, remove } = useDocuments(scope);

  if (documents.isLoading) return <SkeletonRows label="Loading documents" />;
  if (documents.isError) {
    return <ErrorState error={documents.error} onRetry={() => void documents.refetch()} />;
  }
  if (!documents.data?.items.length) {
    return <EmptyState title="No documents yet">{emptyMessage}</EmptyState>;
  }

  return (
    <DocumentTable
      documents={documents.data.items}
      scope={scope}
      formatStatus={formatStatus}
      onReingest={(id) => reingest.mutate(id)}
      onDelete={(id) => remove.mutate(id)}
    />
  );
}
