import { create } from "zustand";

export const TEMPLATE_PRODUCT_URL =
  "https://images-cdn.zecat.com/generic_products/1%2Cjpg-1684355775.jpg";

export interface LogoTransform {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  opacity: number;
}

interface ImageStore {
  productImage: string | null;
  logoImage: string | null;
  logoTransform: LogoTransform;
  setProductImage: (image: string | null) => void;
  setLogoImage: (image: string | null) => void;
  setLogoTransform: (transform: Partial<LogoTransform>) => void;
  resetLogoTransform: () => void;
  resetAll: () => void;
}

const defaultLogoTransform: LogoTransform = {
  x: 100,
  y: 100,
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  opacity: 1,
};

export const useImageStore = create<ImageStore>((set) => ({
  productImage: null,
  logoImage: null,
  logoTransform: { ...defaultLogoTransform },

  setProductImage: (image) => set({ productImage: image }),

  setLogoImage: (image) => set({ logoImage: image }),

  setLogoTransform: (transform) =>
    set((state) => ({
      logoTransform: { ...state.logoTransform, ...transform },
    })),

  resetLogoTransform: () => set({ logoTransform: { ...defaultLogoTransform } }),

  resetAll: () =>
    set({
      productImage: null,
      logoImage: null,
      logoTransform: { ...defaultLogoTransform },
    }),
}));

