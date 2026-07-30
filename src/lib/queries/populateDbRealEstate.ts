import addDbField from './addDbField';
import path from 'path';
import { realEstateFieldsPreset } from './data/realEstateFieldsPreset';

process.loadEnvFile(path.resolve(process.cwd(), '.env.test.local')); // ensure always test variables are used

export async function populateDbRealEstate(userId: string) {
  await Promise.all(
    realEstateFieldsPreset.map((field) => {
      console.log('adding: ', field.uiFieldData.fieldName);
      // @ts-expect-error -- always a correct field is passed
      return addDbField({ ...field, userId });
    }),
  );
}
