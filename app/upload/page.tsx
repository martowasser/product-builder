"use client";

import { useRouter } from "next/navigation";
import { ImageUploader } from "@/components/image-uploader";
import { Button } from "@/components/ui/button";
import { useImageStore } from "@/lib/image-store";

export default function UploadProduct() {
  const router = useRouter();
  const { productImage, setProductImage } = useImageStore();

  const handleContinue = () => {
    if (productImage) {
      router.push("/logo");
    }
  };

  const handleBack = () => {
    router.push("/");
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Product</span> Builder
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              1
            </span>
            <span className="font-medium text-foreground">Product</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs">
              2
            </span>
            <span>Logo</span>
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
            title="Upload Your Product"
            description="Start by uploading an image of the product you want to customize"
            onImageSelect={setProductImage}
            currentImage={productImage}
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

            {productImage && (
              <Button size="lg" onClick={handleContinue} className="px-8">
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
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Upload your product image, add your logo, and create stunning mockups
        </div>
      </footer>
    </main>
  );
}

