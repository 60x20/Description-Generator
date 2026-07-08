import AddGenerator from '../_components/Add';
import GeneratorCheckbox from '../_components/Checkbox';
import type {
  AddField,
  FieldMatrix,
  RemoveField,
  SetCheckboxField,
  SetNumberField,
  SetSelectField,
  SetTextField,
} from '../_components/GeneratorComponents';
import GeneratorNumber from '../_components/Number';
import GeneratorSelect from '../_components/Select';
import GeneratorText from '../_components/Text';
import { useEditModeContext } from '../_contexts/EditModeProvider';

interface FormSectionProps {
  fieldMatrix: FieldMatrix;
  addField: AddField;
  removeField: RemoveField;
  setCheckboxField: SetCheckboxField;
  setTextField: SetTextField;
  setNumberField: SetNumberField;
  setSelectField: SetSelectField;
}
export default function FormSection({
  fieldMatrix,
  addField,
  removeField,
  setCheckboxField,
  setTextField,
  setNumberField,
  setSelectField,
}: FormSectionProps) {
  const { editMode } = useEditModeContext();

  return (
    /** @TODO what about a form element for semantic accuracy */
    <section className="flex flex-col gap-4">
      {fieldMatrix.map((row, rowIndex) => {
        return (
          <div
            key={rowIndex}
            className="flex flex-row flex-wrap gap-4 bg-gray-300"
          >
            {row.map((field, columnIndex) => {
              switch (field.type) {
                case 'checkbox':
                  return (
                    <GeneratorCheckbox
                      /** @TODO prefer using field-id from the database */
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setCheckboxField,
                        removeField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value,
                      }}
                    />
                  );
                case 'text':
                  return (
                    <GeneratorText
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setTextField,
                        removeField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value,
                      }}
                    />
                  );
                case 'number':
                  return (
                    <GeneratorNumber
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setNumberField,
                        removeField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value,
                      }}
                    />
                  );
                case 'select':
                  return (
                    <GeneratorSelect
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField: setSelectField,
                        removeField,
                        fieldName: field.fieldName,
                        row: rowIndex,
                        column: columnIndex,
                        value: field.value,
                        options: field.options,
                      }}
                    />
                  );
              }
            })}
            {/* add a column */}
            {editMode && (
              <AddGenerator
                // keep current column as key to ensure it remounts after addition
                key={row.length}
                {...{
                  async addFieldBound({ newField, defaultValue }) {
                    await addField({
                      row: rowIndex,
                      column: row.length,
                      newField,
                      addNewRow: false,
                      defaultValue,
                    });
                  },
                }}
              />
            )}
          </div>
        );
      })}
      <div className="flex flex-row flex-wrap gap-4 bg-gray-300">
        {/* add a row */}
        {editMode && (
          <AddGenerator
            // keep current row as key to ensure it remounts after addition
            key={fieldMatrix.length}
            {...{
              async addFieldBound({ newField, defaultValue }) {
                await addField({
                  row: fieldMatrix.length,
                  newField,
                  addNewRow: true,
                  defaultValue,
                });
              },
            }}
          />
        )}
      </div>
    </section>
  );
}
