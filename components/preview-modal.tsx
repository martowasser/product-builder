"use client";

import { useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageDataUrl: string | null;
}

export function PreviewModal({ isOpen, onClose, imageDataUrl }: PreviewModalProps) {
  const handleDownload = useCallback(() => {
    if (!imageDataUrl) return;

    const link = document.createElement("a");
    link.download = `product-mockup-${Date.now()}.png`;
    link.href = imageDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [imageDataUrl]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Preview Your Product</DialogTitle>
          <DialogDescription>
            Here&apos;s how your product will look with the logo
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {imageDataUrl ? (
            <div className="relative rounded-lg overflow-hidden bg-muted">
              <img
                src={imageDataUrl}
                alt="Product preview"
                className="w-full h-auto max-h-[60vh] object-contain"
              />
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
              <p className="text-muted-foreground">Loading preview...</p>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={onClose}>
            Continue Editing
          </Button>
          <Button onClick={handleDownload} disabled={!imageDataUrl}>
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download PNG
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

