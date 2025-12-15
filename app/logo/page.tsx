"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ImageUploader } from "@/components/image-uploader";
import { Button } from "@/components/ui/button";
import { useImageStore } from "@/lib/image-store";

export default function LogoUpload() {
  const router = useRouter();
  const { productImage, logoImage, setLogoImage } = useImageStore();

  // Redirect to home if no product image
  useEffect(() => {
    if (!productImage) {
      router.push("/");
    }
  }, [productImage, router]);

  const handleContinue = () => {
    if (logoImage) {
      router.push("/builder");
    }
  };

  const handleBack = () => {
    router.push("/");
  };

  if (!productImage) {
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col">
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
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              2
            </span>
            <span className="font-medium text-foreground">Logo</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs">
              3
            </span>
            <span>Builder</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-xl space-y-8">
          <ImageUploader
            title="Upload Your Logo"
            description="Now upload the logo you want to place on your product"
            onImageSelect={setLogoImage}
            currentImage={logoImage}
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

            {logoImage && (
              <Button size="lg" onClick={handleContinue} className="px-8">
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
            )}
          </div>
        </div>
      </div>

      {/* Product preview thumbnail */}
      <div className="fixed bottom-20 right-4 p-2 bg-card rounded-lg shadow-lg border">
        <p className="text-xs text-muted-foreground mb-1">Your product</p>
        <img
          src={productImage}
          alt="Product preview"
          className="w-20 h-20 object-contain rounded"
        />
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Your logo will be placed on the product in the next step
        </div>
      </footer>
    </main>
  );
}

