import { handleCatalogItem } from '@/lib/catalogHandler';
export const GET = async (req, { params }) => handleCatalogItem(req, 'downloads', (await params).key);
export const PUT = async (req, { params }) => handleCatalogItem(req, 'downloads', (await params).key);
export const DELETE = async (req, { params }) => handleCatalogItem(req, 'downloads', (await params).key);
