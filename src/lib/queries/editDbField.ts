import removeDbField from './removeDbField';
import addDbField, { type AddDbFieldParams } from './addDbField';

export default async function editDbField(params: AddDbFieldParams) {
  /** @TODO prefer only removing if select to do the edit in a single update */
  const { row, column, userId } = params;
  await removeDbField({ row, column, userId }); // first remove to ensure all data including its options are deleted
  await addDbField(params);
}
