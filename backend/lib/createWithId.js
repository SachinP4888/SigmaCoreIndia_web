import { nextId } from '@/models/Schemas';

// Two saves at the same moment can pick the same number, so try again.
export async function createWithId(Model, data, tries = 5) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await Model.create({ ...data, id: await nextId(Model) });
    } catch (err) {
      if (err.code !== 11000 || !err.keyPattern?.id || attempt >= tries) throw err;
    }
  }
}
