import GeneratorCheckbox from './Checkbox';
import type {
  FieldMatrix,
  SetCheckboxField,
} from './GeneratorComponents';

interface FormSectionProps {
  fieldMatrix: FieldMatrix;
  setCheckboxField: SetCheckboxField;
}
export default function FormSection({
  fieldMatrix,
  setCheckboxField,
}: FormSectionProps) {
  return (
    /** @TODO what about a form element for semantic accuracy */
    <section>
      {fieldMatrix.map((row, rowIndex) => {
        return (
          <div key={rowIndex}>
            {row.map((field, columnIndex) => {
              return (
                <GeneratorCheckbox
                  key={`${String(rowIndex)}-${String(columnIndex)}`}
                  {...{
                    setField,
                    fieldName: field.fieldName,
                    row: rowIndex,
                    column: columnIndex,
                    value: Boolean(field.value),
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </section>
  );
}
