import type { FieldMatrix } from './GeneratorComponents';

export default function DescriptionPreview({
  fieldMatrix,
}: {
  fieldMatrix: FieldMatrix;
}) {
  const description = generateDescription(fieldMatrix);

  return <section>{description}</section>;
}

function generateDescription(fieldMatrix: FieldMatrix): string {
  const descriptionMatrix: string[][] = [];

  // extract descriptions of selected fields
  for (const row of fieldMatrix) {
    const descriptionRow: string[] = [];
    for (const field of row) {
      /** @TODO if value undefined use default value or always initialize to default value after retrieving */
      if (field.value === true) {
        descriptionRow.push(field.description);
      }
    }
    descriptionMatrix.push(descriptionRow);
  }

  // concatenate columns, insert newline for rows
  let generatedDescription = '';
  descriptionMatrix.forEach((row) => {
    generatedDescription += row.join(' ') + '\n';
  });
  return generatedDescription;
}
