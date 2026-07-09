import type { FieldMatrix } from '../_components/GeneratorComponents';

export default function DescriptionPreview({
  fieldMatrix,
}: {
  fieldMatrix: FieldMatrix;
}) {
  const description = generateDescription(fieldMatrix);

  return (
    <section className="flex flex-col gap-4 bg-gray-300 p-1">
      {description}
    </section>
  );
}

/** @internal exported for unit testing */
export function generateDescription(fieldMatrix: FieldMatrix) {
  const descriptionMatrix: string[][] = [];

  // extract descriptions of selected fields
  for (const row of fieldMatrix) {
    if (row === undefined) continue; // in case sparse

    const descriptionRow: string[] = [];
    for (const field of row) {
      if (field === undefined) continue; // in case sparse

      switch (field.type) {
        case 'checkbox': {
          if (field.value) {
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
          const selectedOption = field.options[field.value];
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

  // concatenate columns as <p> rows
  return descriptionMatrix.map((row, i) => <p key={i}>{row.join(' ')}</p>);
}
