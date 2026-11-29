import { promises as fs, type Dirent } from "fs";
import path from "path";
import ProjectGalleryClient from "./ProjectGalleryClient";

type BrandConfig = {
  title: string;
  folder: string;
  accent: string;
};

const brandConfigs: BrandConfig[] = [
  {
    title: "Prodekor",
    folder: "prodekor",
    accent: "Detay odaklı tasarım",
  },
  {
    title: "Masif Prekast",
    folder: "masif_prekast",
    accent: "Güçlü ve güvenilir yapı",
  },
  {
    title: "Hafifletilmiş Prekast",
    folder: "hafif_prekast",
    accent: "Hafif, hızlı ve estetik",
  },
  {
    title: "Pro Piyer",
    folder: "propiyer",
    accent: "Pratik ve yenilikçi çözüm",
  },
  {
    title: "Pro Levha",
    folder: "prolevha",
    accent: "Modern cephe sistemleri",
  },
];

function isImageFile(fileName: string) {
  return /\.(jpg|jpeg|png|webp|avif)$/i.test(fileName);
}

async function collectImages(dirPath: string, relativeDir = ""): Promise<string[]> {
  let entries: Dirent[];
  try {
    entries = await fs.readdir(dirPath, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }

  const images: string[] = [];

  for (const entry of entries) {
    const relativePath = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      const nestedImages = await collectImages(fullPath, relativePath);
      images.push(...nestedImages);
    } else if (isImageFile(entry.name)) {
      images.push(relativePath.replace(/\\/g, "/"));
    }
  }

  return images;
}

export default async function ProjectGallery() {
  const brands = await Promise.all(
    brandConfigs.map(async (brand) => {
      const brandRootPath = path.join(process.cwd(), "public", "images", brand.folder);
      const imageFiles = await collectImages(brandRootPath);
      const images = imageFiles
        .slice(0, 3)
        .map((file) => path.posix.join("/images", brand.folder, file));

      return {
        ...brand,
        images,
        hasProjects: images.length > 0,
      };
    })
  );

  return <ProjectGalleryClient brands={brands} initialBrandTitle={brands[0]?.title ?? "Prodekor"} />;
}
