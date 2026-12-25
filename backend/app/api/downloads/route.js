import { handleCatalogCollection } from '@/lib/catalogHandler';
export const GET = (req) => handleCatalogCollection(req, 'downloads');
export const POST = (req) => handleCatalogCollection(req, 'downloads');
