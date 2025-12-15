"use client";

import { useEffect, useRef, useState, forwardRef, useImperativeHandle, useCallback } from "react";
import { Stage, Layer, Image as KonvaImage, Transformer } from "react-konva";
import Konva from "konva";
import type { LogoTransform } from "@/lib/image-store";

export interface ProjectCanvasHandle {
  exportImage: () => string | null;
}

interface ProjectCanvasProps {
  width: number;
  height: number;
  productImage: string;
  logoImage: string | null;
  logoTransform: LogoTransform | null;
  onTransformChange: (transform: LogoTransform) => void;
}

const defaultLogoTransform: LogoTransform = {
  x: 100,
  y: 100,
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  opacity: 1,
};

export const ProjectCanvas = forwardRef<ProjectCanvasHandle, ProjectCanvasProps>(
  function ProjectCanvas(
    { width, height, productImage, logoImage, logoTransform, onTransformChange },
    ref
  ) {
    const [productImg, setProductImg] = useState<HTMLImageElement | null>(null);
    const [loadedLogoImg, setLoadedLogoImg] = useState<HTMLImageElement | null>(null);
    const [loadedLogoSrc, setLoadedLogoSrc] = useState<string | null>(null);
    const [isSelected, setIsSelected] = useState(true);
    
    // Use the prop directly, falling back to default
    const currentTransform = logoTransform || defaultLogoTransform;

    const stageRef = useRef<Konva.Stage>(null);
    const logoRef = useRef<Konva.Image>(null);
    const transformerRef = useRef<Konva.Transformer>(null);
    const prevLogoImageRef = useRef<string | null>(null);

    // Derive if we should show the logo - only if prop is set AND we have loaded that specific image
    const logoImg = logoImage && loadedLogoSrc === logoImage ? loadedLogoImg : null;

    // Load product image
    useEffect(() => {
      if (productImage) {
        const img = new window.Image();
        img.src = productImage;
        img.onload = () => setProductImg(img);
      }
    }, [productImage]);

    // Memoize onTransformChange to avoid dependency issues
    const stableOnTransformChange = useCallback(
      (transform: LogoTransform) => {
        onTransformChange(transform);
      },
      [onTransformChange]
    );

    // Load logo image - only when logoImage is truthy
    useEffect(() => {
      if (!logoImage) {
        // Clear tracking refs when logo is removed
        prevLogoImageRef.current = null;
        return;
      }

      const img = new window.Image();
      img.src = logoImage;
      img.onload = () => {
        setLoadedLogoImg(img);
        setLoadedLogoSrc(logoImage);
        
        // Set initial position in center only when logo changes
        if (prevLogoImageRef.current !== logoImage) {
          prevLogoImageRef.current = logoImage;
          // Only set initial position if transform is at default position
          if (
            currentTransform.x === defaultLogoTransform.x &&
            currentTransform.y === defaultLogoTransform.y
          ) {
            const scale = Math.min(150 / img.width, 150 / img.height, 1);
            const newTransform = {
              ...defaultLogoTransform,
              x: width / 2 - (img.width * scale) / 2,
              y: height / 2 - (img.height * scale) / 2,
              scaleX: scale,
              scaleY: scale,
            };
            stableOnTransformChange(newTransform);
          }
        }
      };
    }, [logoImage, width, height, currentTransform.x, currentTransform.y, stableOnTransformChange]);

    // Attach transformer to logo
    useEffect(() => {
      if (isSelected && logoRef.current && transformerRef.current) {
        transformerRef.current.nodes([logoRef.current]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    }, [isSelected, logoImg]);

    // Expose export function
    useImperativeHandle(ref, () => ({
      exportImage: () => {
        if (stageRef.current) {
          // Hide transformer for export
          if (transformerRef.current) {
            transformerRef.current.visible(false);
          }
          const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
          if (transformerRef.current) {
            transformerRef.current.visible(true);
          }
          return dataUrl;
        }
        return null;
      },
    }));

    const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
      const newTransform = {
        ...currentTransform,
        x: e.target.x(),
        y: e.target.y(),
      };
      onTransformChange(newTransform);
    };

    const handleTransformEnd = () => {
      const node = logoRef.current;
      if (node) {
        const newTransform = {
          ...currentTransform,
          x: node.x(),
          y: node.y(),
          scaleX: node.scaleX(),
          scaleY: node.scaleY(),
          rotation: node.rotation(),
        };
        onTransformChange(newTransform);
      }
    };

    const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      if (e.target === e.target.getStage()) {
        setIsSelected(false);
      }
    };

    const handleLogoClick = () => {
      setIsSelected(true);
    };

    // Calculate scale for product image to fit canvas
    let productScale = 1;
    let productX = 0;
    let productY = 0;
    if (productImg) {
      const scaleX = width / productImg.width;
      const scaleY = height / productImg.height;
      productScale = Math.min(scaleX, scaleY);
      productX = (width - productImg.width * productScale) / 2;
      productY = (height - productImg.height * productScale) / 2;
    }

    return (
      <div className="border rounded-lg overflow-hidden bg-[repeating-conic-gradient(#e5e7eb_0%_25%,transparent_0%_50%)] bg-[length:20px_20px] shadow-inner">
        <Stage
          ref={stageRef}
          width={width}
          height={height}
          onClick={handleStageClick}
          onTap={handleStageClick}
        >
          <Layer>
            {/* Product background */}
            {productImg && (
              <KonvaImage
                image={productImg}
                x={productX}
                y={productY}
                width={productImg.width * productScale}
                height={productImg.height * productScale}
              />
            )}

            {/* Logo layer */}
            {logoImg && (
              <KonvaImage
                ref={logoRef}
                image={logoImg}
                x={currentTransform.x}
                y={currentTransform.y}
                scaleX={currentTransform.scaleX}
                scaleY={currentTransform.scaleY}
                rotation={currentTransform.rotation}
                opacity={currentTransform.opacity}
                draggable
                onClick={handleLogoClick}
                onTap={handleLogoClick}
                onDragEnd={handleDragEnd}
                onTransformEnd={handleTransformEnd}
              />
            )}

            {/* Transformer for resizing/rotating */}
            {isSelected && logoImg && (
              <Transformer
                ref={transformerRef}
                boundBoxFunc={(oldBox, newBox) => {
                  if (newBox.width < 20 || newBox.height < 20) {
                    return oldBox;
                  }
                  return newBox;
                }}
                rotateEnabled={true}
                enabledAnchors={[
                  "top-left",
                  "top-right",
                  "bottom-left",
                  "bottom-right",
                ]}
              />
            )}
          </Layer>
        </Stage>
      </div>
    );
  }
);
