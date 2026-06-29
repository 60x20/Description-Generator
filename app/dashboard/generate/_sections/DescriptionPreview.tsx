import type { FieldMatrix } from '../_components/GeneratorComponents';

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
      switch (field.type) {
        case 'checkbox': {
          if (field.value === true) {
            descriptionRow.push(field.description);
          }
          break;
        }
        case 'text': {
          // if defined and not `''`
          if (field.value) {
            descriptionRow.push(field.value);
          }
          break;
        }
        case 'number': {
          if (typeof field.value === 'number') {
            descriptionRow.push(String(field.value));
          }
          break;
        }
        case 'select': {
          const selectedOption = field.options[field.value ?? 0];
          // make sure the selected option is not no-select
          if (selectedOption.optionName) {
            descriptionRow.push(selectedOption.description);
          }
          break;
        }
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
