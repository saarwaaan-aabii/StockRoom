import { blank, type Equipment, type Values } from './models/equipment';

export function initialValues(item?: Equipment): Values {
  // TODO EXAM.5.2 Populate all five fields when editing.
  if (!item) return blank;
  return {
    name: item.name,
    quantity: String(item.quantity),
    categoryId: item.categoryId,
    description: item.description,
    available: item.available,
  };
}

export function save(items: Equipment[], values: Values, editId?: string): Equipment[] {
  // TODO EXAM.5.4 Normalize values and return the next inventory for immediate display.
  const normalized = {
    name: values.name.trim(),
    quantity: Number(values.quantity),
    categoryId: values.categoryId,
    description: values.description,
    available: values.available,
  };
  // TODO EXAM.5.1 Create a record with a unique, stable ID when editId is absent.
  if (!editId) {
    return [...items, { id: 'IT-' + Date.now().toString(36), ...normalized }];
  }
  // TODO EXAM.5.3 Replace only the matching record immutably when editing.
  return items.map(item =>
    item.id !== editId ? item : { id: item.id, ...normalized },
  );
}
