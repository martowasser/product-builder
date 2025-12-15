"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useProjectStore } from "@/lib/project-store";

export default function ProjectLanding() {
  const router = useRouter();
  const { products, logos, variants, resetProject, hasExistingProject } = useProjectStore();

  const handleNewProject = () => {
    resetProject();
    router.push("/project/products");
  };

  const handleContinueProject = () => {
    // Navigate based on current progress
    if (products.length === 0) {
      router.push("/project/products");
    } else if (logos.length === 0) {
      router.push("/project/logos");
    } else {
      router.push("/project/builder");
    }
  };

  const hasProject = hasExistingProject();

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Project</span> Builder
          </h1>
          <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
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
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Home
          </Button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              Build Multiple Products
            </h2>
            <p className="text-muted-foreground text-lg">
              Create a collection of branded products with your logos
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* New Project Card */}
            <Card
              className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-primary/50"
              onClick={handleNewProject}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    Start Fresh
                  </span>
                </div>
                <div className="aspect-video relative bg-muted/50 rounded-lg overflow-hidden flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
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
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Create new project
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">New Project</h3>
                  <p className="text-sm text-muted-foreground">
                    Start a new project by uploading multiple product images and
                    logos to create your branded collection.
                  </p>
                </div>
                <Button className="w-full group-hover:bg-primary">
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
            </Card>

            {/* Continue Project Card */}
            <Card
              className={`group relative overflow-hidden transition-all duration-300 ${
                hasProject
                  ? "cursor-pointer hover:shadow-xl hover:scale-[1.02] hover:border-primary/50"
                  : "opacity-50 cursor-not-allowed"
              }`}
              onClick={hasProject ? handleContinueProject : undefined}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                    {hasProject ? "In Progress" : "No Project"}
                  </span>
                </div>
                <div className="aspect-video relative bg-muted/50 rounded-lg overflow-hidden flex items-center justify-center">
                  {hasProject ? (
                    <div className="w-full h-full p-4 grid grid-cols-3 gap-2">
                      {products.slice(0, 6).map((product) => (
                        <div
                          key={product.id}
                          className="bg-background rounded overflow-hidden"
                        >
                          <img
                            src={product.imageDataUrl}
                            alt="Product"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                      {products.length === 0 && (
                        <div className="col-span-3 flex items-center justify-center text-muted-foreground text-sm">
                          No products yet
                        </div>
                      )}
                    </div>
                  ) : (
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
                            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                          />
                        </svg>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        No saved project
                      </p>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Continue Project</h3>
                  <p className="text-sm text-muted-foreground">
                    {hasProject ? (
                      <>
                        {products.length} product{products.length !== 1 && "s"},{" "}
                        {logos.length} logo{logos.length !== 1 && "s"}
                        {variants.length > 0 && (
                          <>
                            , {variants.length} variant{variants.length !== 1 && "s"}
                          </>
                        )}
                      </>
                    ) : (
                      "Start a new project to see your progress here"
                    )}
                  </p>
                </div>
                <Button
                  variant={hasProject ? "default" : "outline"}
                  className="w-full"
                  disabled={!hasProject}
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
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                  Continue Project
                </Button>
              </div>
            </Card>
          </div>

          {/* Project Flow Steps */}
          <div className="mt-12 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4 text-center">
              How it works
            </h3>
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                {
                  step: "1",
                  title: "Upload Products",
                  desc: "Add all your product images",
                },
                {
                  step: "2",
                  title: "Upload Logos",
                  desc: "Add your brand logos",
                },
                {
                  step: "3",
                  title: "Build",
                  desc: "Position logos on each product",
                },
                {
                  step: "4",
                  title: "Preview",
                  desc: "Review and download collection",
                },
              ].map((item) => (
                <div key={item.step} className="text-center space-y-2">
                  <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
                    {item.step}
                  </div>
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Create stunning product collections with your logos
        </div>
      </footer>
    </main>
  );
}


