import GeneratorCheckbox from '../_components/Checkbox';
import type {
  FieldMatrix,
  SetCheckboxField,
  SetNumberField,
  SetSelectField,
  SetTextField,
} from '../_components/GeneratorComponents';
import GeneratorNumber from '../_components/Number';
import GeneratorSelect from '../_components/Select';
import GeneratorText from '../_components/Text';

interface FormSectionProps {
  fieldMatrix: FieldMatrix;
  setCheckboxField: SetCheckboxField;
  setTextField: SetTextField;
  setNumberField: SetNumberField;
  setSelectField: SetSelectField;
}
export default function FormSection({
  fieldMatrix,
  setCheckboxField,
  setTextField,
  setNumberField,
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
                case 'text':
                  return (
                    <GeneratorText
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setTextField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value ?? '',
                      }}
                    />
                  );
                case 'number':
                  return (
                    <GeneratorNumber
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setNumberField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value ?? '',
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
