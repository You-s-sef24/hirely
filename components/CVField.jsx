"use client";

import { useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_MB = 5;

export default function CVField({ file, onChange, className }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const pick = (f) => {
    if (!f) return;
    if (!EXTENSIONS.some((ext) => f.name.toLowerCase().endsWith(ext)))
      return setError("Choose a PDF, DOC or DOCX file.");
    if (f.size > MAX_MB * 1024 * 1024)
      return setError(`File must be ${MAX_MB} MB or smaller.`);
    setError("");
    onChange(f);
  };

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Label htmlFor="cv">CV</Label>
      <input
        id="cv"
        ref={inputRef}
        type="file"
        accept={EXTENSIONS.join(",")}
        className="hidden"
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            pick(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            "flex w-full flex-col items-center gap-2 rounded-lg border border-dashed p-8 transition-colors",
            "hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            dragging && "border-primary bg-muted",
          )}
        >
          <Upload className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm font-medium">
            Drop your CV here or click to browse
          </span>
          <span className="text-xs text-muted-foreground">
            PDF, DOC or DOCX, up to {MAX_MB} MB
          </span>
        </button>
      ) : (
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <FileText className="h-6 w-6 shrink-0 text-muted-foreground" />
          <p className="min-w-0 flex-1 truncate text-sm font-medium">
            {file.name}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Remove file"
            onClick={() => onChange(null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
