"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useImageStore, TEMPLATE_PRODUCT_URL } from "@/lib/image-store";

export default function Home() {
  const router = useRouter();
  const { setProductImage, resetAll } = useImageStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleCustomProduct = () => {
    resetAll();
    router.push("/upload");
  };

  const handleQuickStart = async () => {
    setIsLoading(true);
    try {
      // Fetch image via proxy to get base64 (avoids tainted canvas)
      const response = await fetch(
        `/api/proxy-image?url=${encodeURIComponent(TEMPLATE_PRODUCT_URL)}`
      );
      const data = await response.json();
      
      if (data.dataUrl) {
        setProductImage(data.dataUrl);
        router.push("/logo");
      } else {
        console.error("Failed to load template image");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error loading template:", error);
      setIsLoading(false);
    }
  };

  const handleProjectBuilder = () => {
    router.push("/project");
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-xl font-bold tracking-tight text-center">
            <span className="text-primary">Product</span> Builder
          </h1>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              Create Your Custom Product
            </h2>
            <p className="text-muted-foreground text-lg">
              Choose how you want to get started
            </p>
          </div>

          {/* Project Builder Banner */}
          <Card
            className={`group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary/50 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 ${
              isLoading ? "pointer-events-none opacity-70" : ""
            }`}
            onClick={handleProjectBuilder}
          >
            <div className="p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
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
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <h3 className="text-lg font-semibold">Project Builder</h3>
                  <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    New
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Create a collection of products with multiple logos. Perfect for batch processing and creating complete branded product lines.
                </p>
              </div>
              <Button className="shrink-0">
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
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
                Start Project
              </Button>
            </div>
          </Card>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or create a single product
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Quick Start Card */}
            <Card
              className={`group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-primary/50 ${
                isLoading ? "pointer-events-none opacity-70" : ""
              }`}
              onClick={handleQuickStart}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    Recommended
                  </span>
                </div>
                <div className="aspect-square relative bg-muted/50 rounded-lg overflow-hidden">
                  <img
                    src={TEMPLATE_PRODUCT_URL}
                    alt="Grey backpack template"
                    className="w-full h-full object-contain p-4"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Quick Start: Grey Backpack</h3>
                  <p className="text-sm text-muted-foreground">
                    Start immediately with our pre-made backpack template. Just upload your logo and start designing.
                  </p>
                </div>
                <Button className="w-full group-hover:bg-primary" disabled={isLoading}>
                  {isLoading ? (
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
                      Loading...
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
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      Get Started
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Custom Upload Card */}
            <Card
              className={`group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-primary/50 ${
                isLoading ? "pointer-events-none opacity-70" : ""
              }`}
              onClick={handleCustomProduct}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                    Custom
                  </span>
                </div>
                <div className="aspect-square relative bg-muted/50 rounded-lg overflow-hidden flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-muted-foreground"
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
                    <p className="text-sm text-muted-foreground">
                      Your product image
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Upload Your Product</h3>
                  <p className="text-sm text-muted-foreground">
                    Have your own product image? Upload it and place your logo exactly where you want it.
                  </p>
                </div>
                <Button variant="outline" className="w-full">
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
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                  Upload Product
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Create stunning product mockups with your logo in minutes
        </div>
      </footer>
    </main>
  );
}
