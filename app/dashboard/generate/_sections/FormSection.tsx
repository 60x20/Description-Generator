import GeneratorCheckbox from '../_components/Checkbox';
import type {
  FieldMatrix,
  SetCheckboxField,
  SetSelectField,
} from '../_components/GeneratorComponents';
import GeneratorSelect from '../_components/Select';

interface FormSectionProps {
  fieldMatrix: FieldMatrix;
  setCheckboxField: SetCheckboxField;
  setSelectField: SetSelectField;
}
export default function FormSection({
  fieldMatrix,
  setCheckboxField,
  setSelectField,
}: FormSectionProps) {
  return (
    /** @TODO what about a form element for semantic accuracy */
    <section>
      {fieldMatrix.map((row, rowIndex) => {
        return (
          <div key={rowIndex}>
            {row.map((field, columnIndex) => {
              switch (field.type) {
                case 'checkbox':
                  return (
                    <GeneratorCheckbox
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setCheckboxField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: Boolean(field.value),
                      }}
                    />
                  );
                case 'select':
                  return (
                    <GeneratorSelect
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setSelectField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value ?? 0, // select empty option by default
                        options: field.options,
                      }}
                    />
                  );
              }
            })}
          </div>
        );
      })}
    </section>
  );
}
