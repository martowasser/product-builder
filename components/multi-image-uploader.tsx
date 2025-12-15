"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

interface UploadedImage {
  id: string;
  dataUrl: string;
}

interface MultiImageUploaderProps {
  onImagesChange: (imageDataUrls: string[]) => void;
  title: string;
  description: string;
  existingImages?: UploadedImage[];
  onRemoveImage?: (id: string) => void;
}

export function MultiImageUploader({
  onImagesChange,
  title,
  description,
  existingImages = [],
  onRemoveImage,
}: MultiImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(
    (files: FileList | File[]) => {
      const validFiles = Array.from(files).filter((file) =>
        file.type.match(/^image\/(png|jpe?g|webp)$/)
      );

      if (validFiles.length === 0) {
        return;
      }

      const promises = validFiles.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
              resolve(e.target?.result as string);
            };
            reader.readAsDataURL(file);
          })
      );

      Promise.all(promises).then((dataUrls) => {
        onImagesChange(dataUrls);
      });
    },
    [onImagesChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  // Use a ref to store the latest processFiles to avoid effect re-running
  const processFilesRef = useRef(processFiles);
  processFilesRef.current = processFiles;

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      const imageFiles: File[] = [];
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            imageFiles.push(file);
          }
        }
      }
      if (imageFiles.length > 0) {
        e.preventDefault();
        processFilesRef.current(imageFiles);
      }
    };

    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        processFiles(e.target.files);
      }
      // Reset input value to allow selecting the same files again
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [processFiles]
  );

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleRemoveImage = useCallback(
    (id: string) => {
      if (onRemoveImage) {
        onRemoveImage(id);
      }
    },
    [onRemoveImage]
  );

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-2 text-center">{title}</h2>
      <p className="text-muted-foreground mb-6 text-center">{description}</p>

      {/* Upload area */}
      <Card
        className={`relative overflow-hidden transition-all duration-200 mb-6 ${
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
          className="cursor-pointer p-8 min-h-[200px] flex flex-col items-center justify-center gap-4"
        >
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
              Drop your images here, or{" "}
              <span className="text-primary">browse</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Select multiple files or press{" "}
              <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">
                Ctrl+V
              </kbd>{" "}
              to paste
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            Supports PNG, JPG, WebP
          </p>
        </div>
      </Card>

      {/* Image grid */}
      {existingImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">
              Uploaded Images ({existingImages.length})
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {existingImages.map((image) => (
              <div
                key={image.id}
                className="relative group aspect-square rounded-lg overflow-hidden bg-muted border"
              >
                <img
                  src={image.dataUrl}
                  alt="Uploaded"
                  className="w-full h-full object-contain p-2"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveImage(image.id);
                  }}
                  className="absolute top-2 right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}

