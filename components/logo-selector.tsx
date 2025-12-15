"use client";

import { Card } from "@/components/ui/card";
import { ProjectLogo } from "@/lib/project-store";

interface LogoSelectorProps {
  logos: ProjectLogo[];
  selectedLogoId: string | null;
  onSelectLogo: (logoId: string | null) => void;
}

export function LogoSelector({
  logos,
  selectedLogoId,
  onSelectLogo,
}: LogoSelectorProps) {
  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold mb-3">Select a Logo</h3>
      <div className="grid grid-cols-3 gap-2">
        {logos.map((logo) => (
          <button
            key={logo.id}
            onClick={() =>
              onSelectLogo(selectedLogoId === logo.id ? null : logo.id)
            }
            className={`relative aspect-square rounded-lg border-2 overflow-hidden transition-all p-1 ${
              selectedLogoId === logo.id
                ? "border-primary bg-primary/10 ring-2 ring-primary ring-offset-2"
                : "border-muted hover:border-primary/50 bg-muted/50"
            }`}
          >
            <img
              src={logo.imageDataUrl}
              alt="Logo option"
              className="w-full h-full object-contain"
            />
            {selectedLogoId === logo.id && (
              <div className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-primary-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
      {selectedLogoId && (
        <button
          onClick={() => onSelectLogo(null)}
          className="mt-3 text-xs text-muted-foreground hover:text-foreground underline"
        >
          Clear selection
        </button>
      )}
    </Card>
  );
}


