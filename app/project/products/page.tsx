"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { MultiImageUploader } from "@/components/multi-image-uploader";
import { useProjectStore } from "@/lib/project-store";

export default function ProjectProducts() {
  const router = useRouter();
  const { products, addProducts, removeProduct } = useProjectStore();

  const handleImagesChange = (imageDataUrls: string[]) => {
    addProducts(imageDataUrls);
  };

  const handleContinue = () => {
    if (products.length > 0) {
      router.push("/project/logos");
    }
  };

  const handleBack = () => {
    router.push("/project");
  };

  const existingImages = products.map((p) => ({
    id: p.id,
    dataUrl: p.imageDataUrl,
  }));

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Project</span> Builder
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              1
            </span>
            <span className="font-medium text-foreground">Products</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs">
              2
            </span>
            <span>Logos</span>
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
            title="Upload Your Products"
            description="Add all the product images you want to customize with logos"
            onImagesChange={handleImagesChange}
            existingImages={existingImages}
            onRemoveImage={removeProduct}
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
              disabled={products.length === 0}
              className="px-8"
            >
              Continue to Logo Upload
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

          {products.length > 0 && (
            <p className="text-center text-sm text-muted-foreground">
              {products.length} product{products.length !== 1 && "s"} ready
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Upload multiple product images to create your collection
        </div>
      </footer>
    </main>
  );
}


