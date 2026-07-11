export type CarAssetDTO = {
  id: string;
  slug: string;
  make: string;
  makeLabel: string;
  label: string;
  year: string | null;
  format: "glb" | "gltf";
  filePath: string;
  author: string;
  sourceUrl: string;
  licenseType: string;
};
