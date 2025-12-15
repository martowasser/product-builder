"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ImageUploaderProps {
  onImageSelect: (imageDataUrl: string) => void;
  title: string;
  description: string;
  currentImage?: string | null;
}

export function ImageUploader({
  onImageSelect,
  title,
  description,
  currentImage,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Use currentImage directly as the preview - no local state needed
  const preview = currentImage ?? null;

  const processFile = useCallback(
    (file: File) => {
      if (!file.type.match(/^image\/(png|jpe?g|webp)$/)) {
        alert("Please upload a PNG, JPG, or WebP image.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onImageSelect(result);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  // Use a ref to store the latest processFile to avoid effect re-running
  const processFileRef = useRef(processFile);
  processFileRef.current = processFile;

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            processFileRef.current(file);
            break;
          }
        }
      }
    };

    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleClear = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-2 text-center">{title}</h2>
      <p className="text-muted-foreground mb-6 text-center">{description}</p>

      <Card
        className={`relative overflow-hidden transition-all duration-200 ${
          isDragging
            ? "border-primary border-2 bg-primary/5 scale-[1.02]"
            : "border-dashed border-2 hover:border-primary/50"
        }`}
      >
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={handleClick}
          className="cursor-pointer p-8 min-h-[300px] flex flex-col items-center justify-center gap-4"
        >
          {preview ? (
            <div className="relative w-full">
              <img
                src={preview}
                alt="Preview"
                className="max-h-[250px] mx-auto object-contain rounded-lg shadow-sm"
              />
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 mx-auto block"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
              >
                Choose different image
              </Button>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground">
                  Drop your image here, or{" "}
                  <span className="text-primary">browse</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  or press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Ctrl+V</kbd> to paste
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Supports PNG, JPG, WebP
              </p>
            </>
          )}
        </div>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}
