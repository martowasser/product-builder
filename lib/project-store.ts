import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LogoTransform } from "./image-store";

// Base product (uploaded image, reusable)
export interface ProjectProduct {
  id: string;
  imageDataUrl: string;
}

export interface ProjectLogo {
  id: string;
  imageDataUrl: string;
}

// Variant = product + logo combination
export interface ProductVariant {
  id: string;
  productId: string;
  assignedLogoId: string | null;
  logoTransform: LogoTransform | null;
  builtImageDataUrl: string | null;
}

interface ProjectState {
  products: ProjectProduct[];
  logos: ProjectLogo[];
  variants: ProductVariant[];
  currentVariantId: string | null;
}

interface ProjectActions {
  // Product actions
  addProducts: (imageDataUrls: string[]) => void;
  removeProduct: (id: string) => void;
  
  // Logo actions
  addLogos: (imageDataUrls: string[]) => void;
  removeLogo: (id: string) => void;
  
  // Variant actions
  addVariant: (productId: string) => string;
  removeVariant: (id: string) => void;
  assignLogoToVariant: (variantId: string, logoId: string | null) => void;
  updateVariantTransform: (variantId: string, transform: LogoTransform) => void;
  saveVariantBuiltImage: (variantId: string, builtImageDataUrl: string) => void;
  setCurrentVariantId: (variantId: string | null) => void;
  
  // Project actions
  resetProject: () => void;
  hasExistingProject: () => boolean;
}

type ProjectStore = ProjectState & ProjectActions;

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const defaultLogoTransform: LogoTransform = {
  x: 100,
  y: 100,
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  opacity: 1,
};

const initialState: ProjectState = {
  products: [],
  logos: [],
  variants: [],
  currentVariantId: null,
};

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Product actions
      addProducts: (imageDataUrls) =>
        set((state) => ({
          products: [
            ...state.products,
            ...imageDataUrls.map((url) => ({
              id: generateId(),
              imageDataUrl: url,
            })),
          ],
        })),

      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
          // Also remove any variants that use this product
          variants: state.variants.filter((v) => v.productId !== id),
        })),

      // Logo actions
      addLogos: (imageDataUrls) =>
        set((state) => ({
          logos: [
            ...state.logos,
            ...imageDataUrls.map((url) => ({
              id: generateId(),
              imageDataUrl: url,
            })),
          ],
        })),

      removeLogo: (id) =>
        set((state) => ({
          logos: state.logos.filter((l) => l.id !== id),
          // Unassign this logo from any variants
          variants: state.variants.map((v) =>
            v.assignedLogoId === id
              ? { ...v, assignedLogoId: null, logoTransform: null, builtImageDataUrl: null }
              : v
          ),
        })),

      // Variant actions
      addVariant: (productId) => {
        const newId = generateId();
        set((state) => ({
          variants: [
            ...state.variants,
            {
              id: newId,
              productId,
              assignedLogoId: null,
              logoTransform: null,
              builtImageDataUrl: null,
            },
          ],
        }));
        return newId;
      },

      removeVariant: (id) =>
        set((state) => ({
          variants: state.variants.filter((v) => v.id !== id),
        })),

      assignLogoToVariant: (variantId, logoId) =>
        set((state) => ({
          variants: state.variants.map((v) =>
            v.id === variantId
              ? {
                  ...v,
                  assignedLogoId: logoId,
                  logoTransform: logoId ? { ...defaultLogoTransform } : null,
                  builtImageDataUrl: null,
                }
              : v
          ),
        })),

      updateVariantTransform: (variantId, transform) =>
        set((state) => ({
          variants: state.variants.map((v) =>
            v.id === variantId
              ? { ...v, logoTransform: transform, builtImageDataUrl: null }
              : v
          ),
        })),

      saveVariantBuiltImage: (variantId, builtImageDataUrl) =>
        set((state) => ({
          variants: state.variants.map((v) =>
            v.id === variantId ? { ...v, builtImageDataUrl } : v
          ),
        })),

      setCurrentVariantId: (variantId) =>
        set({ currentVariantId: variantId }),

      // Project actions
      resetProject: () => set(initialState),

      hasExistingProject: () => {
        const state = get();
        return state.products.length > 0 || state.logos.length > 0 || state.variants.length > 0;
      },
    }),
    {
      name: "merche-project-store",
    }
  )
);

