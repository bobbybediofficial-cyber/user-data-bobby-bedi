"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { CodeViewer } from "@/components/source-preview/code-viewer";
import {
  SourceProjectSelector,
  type SourceProjectOption,
} from "@/components/source-preview/source-project-selector";
import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { accessCallToAction, accessContact } from "@/content/access";
import type { HighlightedLine } from "@/lib/source-preview/highlight";
import type { SourcePreviewLanguage } from "@/types/project";

interface HighlightedFile {
  id: string;
  path: string;
  language: SourcePreviewLanguage;
  description: string;
  code: string;
  lines: readonly HighlightedLine[];
}

interface SourceShowcaseClientProps {
  files: readonly HighlightedFile[];
  preview: {
    curationNote: string;
    isCompleteSource: false;
  };
  project: {
    slug: string;
    displayName: string;
  };
  projectOptions: readonly SourceProjectOption[];
}

export function SourceShowcaseClient({
  files,
  preview,
  project,
  projectOptions,
}: SourceShowcaseClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [fileState, setFileState] = useState({
    projectSlug: project.slug,
    fileId: files[0]?.id ?? "",
  });
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeFileId =
    fileState.projectSlug === project.slug
      ? fileState.fileId
      : (files[0]?.id ?? "");
  const activeFile = files.find((file) => file.id === activeFileId) ?? files[0];

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  function selectProject(slug: string) {
    if (slug === project.slug) return;
    setFileState({ projectSlug: slug, fileId: "" });
    setCopyStatus("");
    startTransition(() => {
      router.replace(
        slug === "red-spectrum"
          ? "/source-code"
          : `/source-code?project=${encodeURIComponent(slug)}`,
        { scroll: false },
      );
    });
  }

  function selectFile(fileId: string) {
    setFileState({ projectSlug: project.slug, fileId });
    setCopyStatus("");
  }

  async function copySnippet() {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy unavailable");
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(""), 2200);
  }

  return (
    <Section
      className="min-w-0 overflow-hidden pb-14 pt-0 sm:pb-20"
      tone="canvas"
    >
      <Container size="wide">
        <span aria-atomic="true" aria-live="polite" className="sr-only">
          {project.displayName} source preview selected. {files.length} curated
          files available.
        </span>
        <SourceProjectSelector
          disabled={isPending}
          onSelect={selectProject}
          options={projectOptions}
          selectedSlug={project.slug}
        />

        <div className="mt-5 overflow-hidden rounded-panel border border-navy-800 bg-navy-950 shadow-float">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-navy-900 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-coral-400" />
                <span className="size-2.5 rounded-full bg-gold-300" />
                <span className="size-2.5 rounded-full bg-navy-300" />
              </span>
              <p className="font-mono text-sm font-semibold">
                curated-preview/{project.slug}
              </p>
            </div>
            <p className="text-xs font-semibold text-navy-200">
              Essential feature preview
            </p>
          </div>

          {activeFile ? (
            <div
              className={
                isPending
                  ? "grid min-w-0 grid-cols-[minmax(0,1fr)] opacity-60 transition-opacity lg:grid-cols-[18rem_minmax(0,1fr)]"
                  : "grid min-w-0 grid-cols-[minmax(0,1fr)] transition-opacity lg:grid-cols-[18rem_minmax(0,1fr)]"
              }
            >
              <aside
                aria-label="Curated file list"
                className="border-b border-white/10 bg-navy-900/75 p-3 lg:border-b-0 lg:border-r"
              >
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-navy-300">
                  Main files
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:overflow-visible">
                  {files.map((file) => (
                    <button
                      aria-pressed={activeFile.id === file.id}
                      className={
                        activeFile.id === file.id
                          ? "min-w-max rounded-control bg-white/10 px-3 py-3 text-left font-mono text-xs font-semibold text-white lg:min-w-0"
                          : "min-w-max rounded-control px-3 py-3 text-left font-mono text-xs font-semibold text-navy-300 hover:bg-white/5 hover:text-white lg:min-w-0"
                      }
                      key={file.id}
                      onClick={() => selectFile(file.id)}
                      type="button"
                    >
                      <span aria-hidden="true" className="mr-2 text-coral-300">
                        ◇
                      </span>
                      {file.path}
                    </button>
                  ))}
                </div>
                <p className="mt-4 border-t border-white/10 px-3 pt-4 text-xs leading-5 text-navy-300">
                  {activeFile.description}
                </p>
              </aside>
              <CodeViewer
                copyStatus={copyStatus}
                fileName={activeFile.path}
                language={activeFile.language}
                lines={activeFile.lines}
                onCopy={copySnippet}
              />
            </div>
          ) : (
            <div className="px-6 py-16 text-center sm:px-10">
              <h2 className="text-heading-3 font-semibold text-white">
                No {project.displayName} source preview is available yet.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-navy-200">
                {preview.curationNote}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-card border border-coral-200 bg-coral-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-ink-strong">
            If you want the full or complete source code, please contact with
            me.
          </p>
          <div className="flex flex-col gap-2 sm:items-end">
            <a className={buttonClassName({ size: "md" })} href={accessCallToAction.href}>{accessContact.email}</a>
            <a className="text-sm font-semibold text-coral-700 hover:text-coral-900" href={accessContact.phoneHref}>{accessContact.phone}</a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
