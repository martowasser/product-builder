"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { ProjectCanvasControls } from "@/components/project-canvas-controls";
import { LogoSelector } from "@/components/logo-selector";
import { useProjectStore } from "@/lib/project-store";
import type { LogoTransform } from "@/lib/image-store";
import type { ProjectCanvasHandle } from "@/components/project-canvas";

// Dynamic import to avoid SSR issues with Konva
const ProjectCanvas = dynamic(
  () => import("@/components/project-canvas").then((mod) => mod.ProjectCanvas),
  { ssr: false }
);

export default function VariantEditor() {
  const router = useRouter();
  const params = useParams();
  const variantId = params.productId as string; // URL param is still productId for backwards compat

  const {
    products,
    logos,
    variants,
    assignLogoToVariant,
    updateVariantTransform,
    saveVariantBuiltImage,
    setCurrentVariantId,
  } = useProjectStore();

  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 500 });
  const canvasRef = useRef<ProjectCanvasHandle>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Find the variant
  const variant = variants.find((v) => v.id === variantId);
  
  // Find the base product for this variant
  const product = variant 
    ? products.find((p) => p.id === variant.productId) 
    : null;
  
  // Find the selected logo
  const selectedLogo = variant?.assignedLogoId
    ? logos.find((l) => l.id === variant.assignedLogoId)
    : null;

  // Derive transform from variant - no local state needed
  const currentTransform = useMemo(() => {
    return variant?.logoTransform ?? null;
  }, [variant?.logoTransform]);

  // Set current variant ID
  useEffect(() => {
    setCurrentVariantId(variantId);
    return () => setCurrentVariantId(null);
  }, [variantId, setCurrentVariantId]);

  // Redirect if variant not found
  useEffect(() => {
    if (variants.length > 0 && !variant) {
      router.push("/project/builder");
    }
  }, [variants.length, variant, router]);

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

  const handleLogoSelect = useCallback(
    (logoId: string | null) => {
      assignLogoToVariant(variantId, logoId);
    },
    [assignLogoToVariant, variantId]
  );

  const handleTransformChange = useCallback(
    (transform: LogoTransform) => {
      updateVariantTransform(variantId, transform);
    },
    [variantId, updateVariantTransform]
  );

  const handleSave = useCallback(() => {
    if (canvasRef.current && selectedLogo) {
      const dataUrl = canvasRef.current.exportImage();
      if (dataUrl) {
        saveVariantBuiltImage(variantId, dataUrl);
      }
    }
    router.push("/project/builder");
  }, [variantId, saveVariantBuiltImage, selectedLogo, router]);

  const handleBack = useCallback(() => {
    router.push("/project/builder");
  }, [router]);

  if (!variant || !product) {
    return null;
  }

  // Find current variant index for navigation
  const currentIndex = variants.findIndex((v) => v.id === variantId);
  const prevVariant = currentIndex > 0 ? variants[currentIndex - 1] : null;
  const nextVariant =
    currentIndex < variants.length - 1 ? variants[currentIndex + 1] : null;

  return (
    <main className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleBack}>
              <svg
                className="w-4 h-4 mr-1"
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
              Back to Grid
            </Button>
            <h1 className="text-xl font-bold tracking-tight">
              <span className="text-primary">Edit</span> Variant
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Variant {currentIndex + 1} of {variants.length}
            </span>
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
                  {selectedLogo
                    ? "Drag, resize, and rotate your logo to the perfect position"
                    : "Select a logo from the panel to get started"}
                </p>
              </div>

              {/* Navigation between variants */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!prevVariant}
                  onClick={() =>
                    prevVariant && router.push(`/project/builder/${prevVariant.id}`)
                  }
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
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!nextVariant}
                  onClick={() =>
                    nextVariant && router.push(`/project/builder/${nextVariant.id}`)
                  }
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
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <ProjectCanvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                productImage={product.imageDataUrl}
                logoImage={selectedLogo?.imageDataUrl || null}
                logoTransform={currentTransform}
                onTransformChange={handleTransformChange}
              />
            </div>

            <p className="text-center text-xs text-muted-foreground">
              {selectedLogo
                ? "Click on the logo to select it. Drag corners to resize, use the rotation handle to rotate."
                : "Select a logo from the right panel to begin editing."}
            </p>
          </div>

          {/* Controls sidebar */}
          <div className="space-y-4">
            {/* Logo selector */}
            <LogoSelector
              logos={logos}
              selectedLogoId={variant.assignedLogoId}
              onSelectLogo={handleLogoSelect}
            />

            {/* Canvas controls */}
            <ProjectCanvasControls
              logoTransform={currentTransform}
              onTransformChange={handleTransformChange}
              disabled={!selectedLogo}
            />

            {/* Action buttons */}
            <div className="space-y-2">
              <Button
                className="w-full"
                size="lg"
                onClick={handleSave}
                disabled={!selectedLogo}
              >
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Save & Return to Grid
              </Button>

              <Button variant="outline" className="w-full" onClick={handleBack}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
