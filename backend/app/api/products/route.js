import { handleCatalogCollection } from '@/lib/catalogHandler';
export const GET = (req) => handleCatalogCollection(req, 'products');
export const POST = (req) => handleCatalogCollection(req, 'products');
