"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useProjectStore } from "@/lib/project-store";

export default function CollectionPreview() {
  const router = useRouter();
  const { products, logos, variants, resetProject } = useProjectStore();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const completedVariants = variants.filter((v) => v.builtImageDataUrl);

  // Redirect if no completed variants
  useEffect(() => {
    if (variants.length > 0 && completedVariants.length === 0) {
      router.push("/project/builder");
    }
  }, [variants.length, completedVariants.length, router]);

  const handleDownloadSingle = useCallback((dataUrl: string, index: number) => {
    const link = document.createElement("a");
    link.download = `product-variant-${index + 1}-${Date.now()}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const handleDownloadAll = useCallback(async () => {
    setIsDownloading(true);

    // Download each image with a small delay to prevent browser blocking
    for (let i = 0; i < completedVariants.length; i++) {
      const variant = completedVariants[i];
      if (variant.builtImageDataUrl) {
        handleDownloadSingle(variant.builtImageDataUrl, i);
        // Small delay between downloads
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    }

    setIsDownloading(false);
  }, [completedVariants, handleDownloadSingle]);

  const handleBack = () => {
    router.push("/project/builder");
  };

  const handleStartNewProject = () => {
    resetProject();
    router.push("/project");
  };

  const getLogoForVariant = (assignedLogoId: string | null) => {
    if (!assignedLogoId) return null;
    return logos.find((l) => l.id === assignedLogoId);
  };

  if (variants.length === 0 || completedVariants.length === 0) {
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Collection</span> Preview
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Products</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Logos</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Builder</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              4
            </span>
            <span className="font-medium text-foreground">Preview</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Title and actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Your Collection</h2>
              <p className="text-muted-foreground">
                {completedVariants.length} variant
                {completedVariants.length !== 1 && "s"} with logos ready
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleBack}>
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
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Builder
              </Button>
              <Button onClick={handleDownloadAll} disabled={isDownloading}>
                {isDownloading ? (
                  <>
                    <svg
                      className="w-4 h-4 mr-2 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Downloading...
                  </>
                ) : (
                  <>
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
                    Download All ({completedVariants.length})
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Variants gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedVariants.map((variant, index) => {
              const logo = getLogoForVariant(variant.assignedLogoId);
              return (
                <Card
                  key={variant.id}
                  className="group relative overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg"
                  onClick={() => setSelectedImage(variant.builtImageDataUrl)}
                >
                  <div className="aspect-square bg-muted/50">
                    <img
                      src={variant.builtImageDataUrl!}
                      alt={`Variant ${index + 1}`}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <div className="p-3 border-t flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {logo && (
                        <div className="w-6 h-6 bg-muted rounded p-0.5">
                          <img
                            src={logo.imageDataUrl}
                            alt="Logo"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <span className="text-sm font-medium">
                        Variant {index + 1}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadSingle(variant.builtImageDataUrl!, index);
                      }}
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
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </Button>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="text-white font-medium text-sm bg-black/50 px-3 py-1 rounded-full">
                      Click to enlarge
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {products.length}
              </p>
              <p className="text-sm text-muted-foreground">Base Products</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-500">
                {completedVariants.length}
              </p>
              <p className="text-sm text-muted-foreground">Completed Variants</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-muted-foreground">
                {logos.length}
              </p>
              <p className="text-sm text-muted-foreground">Logos Available</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center gap-4 pt-6">
            <Button variant="outline" size="lg" onClick={handleBack}>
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
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Continue Editing
            </Button>
            <Button size="lg" onClick={handleStartNewProject}>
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Start New Project
            </Button>
          </div>
        </div>
      </div>

      {/* Image preview modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Variant Preview</DialogTitle>
            <DialogDescription>
              Click outside or press escape to close
            </DialogDescription>
          </DialogHeader>
          {selectedImage && (
            <div className="mt-4">
              <div className="relative rounded-lg overflow-hidden bg-muted">
                <img
                  src={selectedImage}
                  alt="Variant preview"
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <Button
                  variant="outline"
                  onClick={() => setSelectedImage(null)}
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    const index = completedVariants.findIndex(
                      (v) => v.builtImageDataUrl === selectedImage
                    );
                    handleDownloadSingle(selectedImage, index);
                  }}
                >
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
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Your branded product collection is ready
        </div>
      </footer>
    </main>
  );
}

