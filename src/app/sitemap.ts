import { MetadataRoute } from 'next';
import { connectToDatabase, Service, PortfolioProject } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: new Date() },
    { url: `${baseUrl}/services`, lastModified: new Date() },
    { url: `${baseUrl}/work`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
    { url: `${baseUrl}/privacy`, lastModified: new Date() },
    { url: `${baseUrl}/terms`, lastModified: new Date() },
  ];

  try {
    await connectToDatabase();
    const services = await Service.find({ status: 'published', isDeleted: { $ne: true } }).lean();
    const projects = await PortfolioProject.find({ status: 'published', isDeleted: { $ne: true } }).lean();

    const serviceRoutes: MetadataRoute.Sitemap = services.map((s: any) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: s.updatedAt || new Date(),
    }));

    const projectRoutes: MetadataRoute.Sitemap = projects.map((p: any) => ({
      url: `${baseUrl}/work/${p.slug}`,
      lastModified: p.updatedAt || new Date(),
    }));

    return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
  } catch {
    return staticRoutes;
  }
}
