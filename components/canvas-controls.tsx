"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useImageStore } from "@/lib/image-store";

export function CanvasControls() {
  const { logoTransform, setLogoTransform, resetLogoTransform } = useImageStore();

  const handleOpacityChange = (value: number[]) => {
    setLogoTransform({ opacity: value[0] / 100 });
  };

  const handleScaleChange = (value: number[]) => {
    const scale = value[0] / 100;
    setLogoTransform({ scaleX: scale, scaleY: scale });
  };

  const handleRotationChange = (value: number[]) => {
    setLogoTransform({ rotation: value[0] });
  };

  const handleFlipHorizontal = () => {
    setLogoTransform({ scaleX: -logoTransform.scaleX });
  };

  const handleFlipVertical = () => {
    setLogoTransform({ scaleY: -logoTransform.scaleY });
  };

  const handleRotate90 = () => {
    setLogoTransform({ rotation: (logoTransform.rotation + 90) % 360 });
  };

  // Calculate display values (handle negative scales from flipping)
  const displayScale = Math.round(Math.abs(logoTransform.scaleX) * 100);
  const displayOpacity = Math.round(logoTransform.opacity * 100);
  const displayRotation = Math.round(logoTransform.rotation);

  return (
    <Card className="p-4 space-y-6">
      <div className="space-y-4">
        <h3 className="font-semibold text-sm text-foreground">Logo Controls</h3>

        {/* Opacity */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-sm">Opacity</Label>
            <span className="text-xs text-muted-foreground">{displayOpacity}%</span>
          </div>
          <Slider
            value={[displayOpacity]}
            onValueChange={handleOpacityChange}
            min={10}
            max={100}
            step={1}
          />
        </div>

        {/* Scale */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-sm">Size</Label>
            <span className="text-xs text-muted-foreground">{displayScale}%</span>
          </div>
          <Slider
            value={[displayScale]}
            onValueChange={handleScaleChange}
            min={10}
            max={300}
            step={1}
          />
        </div>

        {/* Rotation */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-sm">Rotation</Label>
            <span className="text-xs text-muted-foreground">{displayRotation}°</span>
          </div>
          <Slider
            value={[displayRotation]}
            onValueChange={handleRotationChange}
            min={0}
            max={359}
            step={1}
          />
        </div>
      </div>

      {/* Quick actions */}
      <div className="space-y-2">
        <Label className="text-sm">Quick Actions</Label>
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleFlipHorizontal}
            title="Flip Horizontal"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12M8 12h8m-8 5h12M4 7v0m0 5v0m0 5v0" />
            </svg>
            <span className="ml-1 text-xs">Flip H</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleFlipVertical}
            title="Flip Vertical"
          >
            <svg className="w-4 h-4 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12M8 12h8m-8 5h12M4 7v0m0 5v0m0 5v0" />
            </svg>
            <span className="ml-1 text-xs">Flip V</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRotate90}
            title="Rotate 90°"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="ml-1 text-xs">90°</span>
          </Button>
        </div>
      </div>

      {/* Reset */}
      <Button
        variant="secondary"
        size="sm"
        onClick={resetLogoTransform}
        className="w-full"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Reset Position
      </Button>
    </Card>
  );
}

