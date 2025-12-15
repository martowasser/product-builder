"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MultiImageUploader } from "@/components/multi-image-uploader";
import { useProjectStore } from "@/lib/project-store";

export default function ProjectLogos() {
  const router = useRouter();
  const { products, logos, addLogos, removeLogo } = useProjectStore();

  // Redirect to products if none uploaded
  useEffect(() => {
    if (products.length === 0) {
      router.push("/project/products");
    }
  }, [products.length, router]);

  const handleImagesChange = (imageDataUrls: string[]) => {
    addLogos(imageDataUrls);
  };

  const handleContinue = () => {
    if (logos.length > 0) {
      router.push("/project/builder");
    }
  };

  const handleBack = () => {
    router.push("/project/products");
  };

  const existingImages = logos.map((l) => ({
    id: l.id,
    dataUrl: l.imageDataUrl,
  }));

  if (products.length === 0) {
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Project</span> Builder
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Products</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              2
            </span>
            <span className="font-medium text-foreground">Logos</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs">
              3
            </span>
            <span>Builder</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs">
              4
            </span>
            <span>Preview</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-4xl space-y-8">
          <MultiImageUploader
            title="Upload Your Logos"
            description="Add all the logos you want to use on your products"
            onImagesChange={handleImagesChange}
            existingImages={existingImages}
            onRemoveImage={removeLogo}
          />

          <div className="flex justify-center gap-4">
            <Button variant="outline" onClick={handleBack}>
              <svg
                className="mr-2 w-4 h-4"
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
              Back
            </Button>

            <Button
              size="lg"
              onClick={handleContinue}
              disabled={logos.length === 0}
              className="px-8"
            >
              Open Builder
              <svg
                className="ml-2 w-4 h-4"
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

          {logos.length > 0 && (
            <p className="text-center text-sm text-muted-foreground">
              {logos.length} logo{logos.length !== 1 && "s"} ready
            </p>
          )}
        </div>
      </div>

      {/* Products preview thumbnail */}
      <div className="fixed bottom-20 right-4 p-2 bg-card rounded-lg shadow-lg border max-w-[200px]">
        <p className="text-xs text-muted-foreground mb-1">
          Your products ({products.length})
        </p>
        <div className="grid grid-cols-3 gap-1">
          {products.slice(0, 6).map((product) => (
            <img
              key={product.id}
              src={product.imageDataUrl}
              alt="Product preview"
              className="w-12 h-12 object-contain rounded bg-muted"
            />
          ))}
          {products.length > 6 && (
            <div className="w-12 h-12 rounded bg-muted flex items-center justify-center text-xs text-muted-foreground">
              +{products.length - 6}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Your logos will be placed on the products in the next step
        </div>
      </footer>
    </main>
  );
}


