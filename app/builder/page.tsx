"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { CanvasControls } from "@/components/canvas-controls";
import { PreviewModal } from "@/components/preview-modal";
import { useImageStore } from "@/lib/image-store";
import { ProductCanvasHandle } from "@/components/product-canvas";

// Dynamic import to avoid SSR issues with Konva
const ProductCanvas = dynamic(
  () => import("@/components/product-canvas").then((mod) => mod.ProductCanvas),
  { ssr: false }
);

export default function Builder() {
  const router = useRouter();
  const { productImage, logoImage, resetAll } = useImageStore();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 500 });
  const canvasRef = useRef<ProductCanvasHandle>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Redirect to home if no images
  useEffect(() => {
    if (!productImage || !logoImage) {
      router.push("/");
    }
  }, [productImage, logoImage, router]);

  // Responsive canvas size
  useEffect(() => {
    const updateCanvasSize = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const maxWidth = Math.min(containerWidth - 32, 800);
        const height = Math.min(maxWidth * 0.75, 600);
        setCanvasSize({ width: maxWidth, height });
      }
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
  }, []);

  const handlePreview = useCallback(() => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.exportImage();
      setPreviewImage(dataUrl);
      setIsPreviewOpen(true);
    }
  }, []);

  const handleStartOver = useCallback(() => {
    resetAll();
    router.push("/");
  }, [resetAll, router]);

  if (!productImage || !logoImage) {
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Product</span> Builder
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Product</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Logo</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              3
            </span>
            <span className="font-medium text-foreground">Builder</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_280px] gap-6">
          {/* Canvas area */}
          <div ref={containerRef} className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Position Your Logo</h2>
                <p className="text-sm text-muted-foreground">
                  Drag, resize, and rotate your logo to the perfect position
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <ProductCanvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
              />
            </div>

            <p className="text-center text-xs text-muted-foreground">
              Click on the logo to select it. Drag corners to resize, use the rotation handle to rotate.
            </p>
          </div>

          {/* Controls sidebar */}
          <div className="space-y-4">
            <CanvasControls />

            {/* Action buttons */}
            <div className="space-y-2">
              <Button className="w-full" size="lg" onClick={handlePreview}>
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Preview Product
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={handleStartOver}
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
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Start Over
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        imageDataUrl={previewImage}
      />
    </main>
  );
}

