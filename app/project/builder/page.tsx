"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useProjectStore } from "@/lib/project-store";

export default function ProjectBuilder() {
  const router = useRouter();
  const {
    products,
    logos,
    variants,
    addVariant,
    removeVariant,
    setCurrentVariantId,
  } = useProjectStore();

  // Redirect if no products or logos
  useEffect(() => {
    if (products.length === 0) {
      router.push("/project/products");
    } else if (logos.length === 0) {
      router.push("/project/logos");
    }
  }, [products.length, logos.length, router]);

  const handleCreateVariant = (productId: string) => {
    const variantId = addVariant(productId);
    setCurrentVariantId(variantId);
    router.push(`/project/builder/${variantId}`);
  };

  const handleVariantClick = (variantId: string) => {
    setCurrentVariantId(variantId);
    router.push(`/project/builder/${variantId}`);
  };

  const handleDeleteVariant = (e: React.MouseEvent, variantId: string) => {
    e.stopPropagation();
    removeVariant(variantId);
  };

  const handleBack = () => {
    router.push("/project/logos");
  };

  const handlePreview = () => {
    router.push("/project/preview");
  };

  // Get product image for a variant
  const getProductForVariant = (productId: string) => {
    return products.find((p) => p.id === productId);
  };

  // Get logo for a variant
  const getLogoForVariant = (logoId: string | null) => {
    if (!logoId) return null;
    return logos.find((l) => l.id === logoId);
  };

  // Variant status helpers
  const completedCount = variants.filter((v) => v.builtImageDataUrl).length;
  const inProgressCount = variants.filter(
    (v) => v.assignedLogoId && !v.builtImageDataUrl
  ).length;
  const pendingCount = variants.filter((v) => !v.assignedLogoId).length;

  if (products.length === 0 || logos.length === 0) {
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
            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-medium">
              ✓
            </span>
            <span className="text-muted-foreground">Logos</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              3
            </span>
            <span className="font-medium text-foreground">Builder</span>
            <span className="text-muted-foreground/40">→</span>
            <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs">
              4
            </span>
            <span>Preview</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Available Products Section */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold">Available Products</h2>
              <p className="text-sm text-muted-foreground">
                Click the + button on a product to create a new variant with a logo
              </p>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {products.map((product) => (
                <Card
                  key={product.id}
                  className="group relative overflow-hidden"
                >
                  <div className="aspect-square bg-muted/50">
                    <img
                      src={product.imageDataUrl}
                      alt="Product"
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <button
                    onClick={() => handleCreateVariant(product.id)}
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <svg
                        className="w-6 h-6"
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
                    </div>
                  </button>
                </Card>
              ))}
            </div>
          </section>

          {/* Variants Section */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-semibold">
                  Product Variants ({variants.length})
                </h2>
                <p className="text-sm text-muted-foreground">
                  {variants.length === 0
                    ? "Create variants by clicking + on products above"
                    : "Click on a variant to edit it"}
                </p>
              </div>
              {variants.length > 0 && (
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span>{completedCount} Complete</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span>{inProgressCount} In Progress</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                    <span>{pendingCount} Pending</span>
                  </div>
                </div>
              )}
            </div>

            {variants.length === 0 ? (
              <div className="border-2 border-dashed rounded-lg p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-muted-foreground"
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
                </div>
                <p className="text-muted-foreground">
                  No variants yet. Click the + button on any product above to get started.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {variants.map((variant) => {
                  const product = getProductForVariant(variant.productId);
                  const logo = getLogoForVariant(variant.assignedLogoId);
                  const status = variant.builtImageDataUrl
                    ? "complete"
                    : variant.assignedLogoId
                    ? "in-progress"
                    : "pending";

                  if (!product) return null;

                  return (
                    <Card
                      key={variant.id}
                      className={`group relative overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
                        status === "complete"
                          ? "border-green-500/50"
                          : status === "in-progress"
                          ? "border-yellow-500/50"
                          : "border-dashed"
                      }`}
                      onClick={() => handleVariantClick(variant.id)}
                    >
                      <div className="aspect-square relative bg-muted/50">
                        {/* Show built image if available, otherwise show product */}
                        {variant.builtImageDataUrl ? (
                          <img
                            src={variant.builtImageDataUrl}
                            alt="Built product"
                            className="w-full h-full object-contain p-2"
                          />
                        ) : (
                          <>
                            <img
                              src={product.imageDataUrl}
                              alt="Product"
                              className="w-full h-full object-contain p-2"
                            />
                            {/* Logo overlay preview */}
                            {logo && (
                              <div className="absolute bottom-2 right-2 w-12 h-12 bg-background/80 rounded p-1 border shadow-sm">
                                <img
                                  src={logo.imageDataUrl}
                                  alt="Logo"
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            )}
                          </>
                        )}

                        {/* Status badge */}
                        <div
                          className={`absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-medium ${
                            status === "complete"
                              ? "bg-green-500/90 text-white"
                              : status === "in-progress"
                              ? "bg-yellow-500/90 text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {status === "complete"
                            ? "Done"
                            : status === "in-progress"
                            ? "In Progress"
                            : "Not Started"}
                        </div>

                        {/* Delete button */}
                        <button
                          onClick={(e) => handleDeleteVariant(e, variant.id)}
                          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive/90 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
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

                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                          <span className="text-white font-medium text-sm">
                            {status === "pending" ? "Assign Logo" : "Edit"}
                          </span>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </section>

          {/* Actions */}
          <div className="flex justify-center gap-4 pt-6">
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
              Back to Logos
            </Button>

            <Button
              size="lg"
              onClick={handlePreview}
              disabled={completedCount === 0}
              className="px-8"
            >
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
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              Preview Collection ({completedCount})
            </Button>
          </div>
        </div>
      </div>

      {/* Logos panel */}
      <div className="fixed bottom-20 right-4 p-3 bg-card rounded-lg shadow-lg border max-w-[220px]">
        <p className="text-xs text-muted-foreground mb-2 font-medium">
          Available Logos ({logos.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {logos.slice(0, 8).map((logo) => (
            <div
              key={logo.id}
              className="w-10 h-10 rounded bg-muted p-1 border"
            >
              <img
                src={logo.imageDataUrl}
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
          ))}
          {logos.length > 8 && (
            <div className="w-10 h-10 rounded bg-muted flex items-center justify-center text-xs text-muted-foreground border">
              +{logos.length - 8}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Create variants by clicking + on products, then assign logos
        </div>
      </footer>
    </main>
  );
}

