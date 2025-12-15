"use client";

import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { Stage, Layer, Image as KonvaImage, Transformer } from "react-konva";
import Konva from "konva";
import { useImageStore } from "@/lib/image-store";

export interface ProductCanvasHandle {
  exportImage: () => string | null;
}

interface ProductCanvasProps {
  width: number;
  height: number;
}

export const ProductCanvas = forwardRef<ProductCanvasHandle, ProductCanvasProps>(
  function ProductCanvas({ width, height }, ref) {
    const { productImage, logoImage, logoTransform, setLogoTransform } = useImageStore();
    const [productImg, setProductImg] = useState<HTMLImageElement | null>(null);
    const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
    const [isSelected, setIsSelected] = useState(true);

    const stageRef = useRef<Konva.Stage>(null);
    const logoRef = useRef<Konva.Image>(null);
    const transformerRef = useRef<Konva.Transformer>(null);

    // Load product image
    useEffect(() => {
      if (productImage) {
        const img = new window.Image();
        img.src = productImage;
        img.onload = () => setProductImg(img);
      }
    }, [productImage]);

    // Load logo image
    useEffect(() => {
      if (logoImage) {
        const img = new window.Image();
        img.src = logoImage;
        img.onload = () => {
          setLogoImg(img);
          // Set initial position in center if not already set
          if (logoTransform.x === 100 && logoTransform.y === 100) {
            const scale = Math.min(150 / img.width, 150 / img.height, 1);
            setLogoTransform({
              x: width / 2 - (img.width * scale) / 2,
              y: height / 2 - (img.height * scale) / 2,
              scaleX: scale,
              scaleY: scale,
            });
          }
        };
      }
    }, [logoImage, width, height, logoTransform.x, logoTransform.y, setLogoTransform]);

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
      setLogoTransform({
        x: e.target.x(),
        y: e.target.y(),
      });
    };

    const handleTransformEnd = () => {
      const node = logoRef.current;
      if (node) {
        setLogoTransform({
          x: node.x(),
          y: node.y(),
          scaleX: node.scaleX(),
          scaleY: node.scaleY(),
          rotation: node.rotation(),
        });
      }
    };

    const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      // Deselect when clicking on empty area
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
                x={logoTransform.x}
                y={logoTransform.y}
                scaleX={logoTransform.scaleX}
                scaleY={logoTransform.scaleY}
                rotation={logoTransform.rotation}
                opacity={logoTransform.opacity}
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
                  // Limit resize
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

