import GeneratorCheckbox from '../_components/Checkbox';
import type {
  AddField,
  EditField,
  FieldMap,
  FieldMatrix,
  RemoveField,
  SetField,
} from '../_components/GeneratorComponents';
import GeneratorNumber from '../_components/Number';
import GeneratorSelect from '../_components/Select';
import GeneratorText from '../_components/Text';
import { useEditModeContext } from '../_contexts/EditModeProvider';
import { AddFieldPopover } from '../_components/FieldForm';
import { FieldGroup } from '@/components/ui/field';
import { Separator } from '@/components/ui/separator';

interface FormBuilderProps {
  fieldMatrix: FieldMatrix;
  addField: AddField;
  removeField: RemoveField;
  editField: EditField<keyof FieldMap>;
  setField: SetField<'checkbox' | 'text' | 'number' | 'select'>;
}
export default function FormBuilder({
  fieldMatrix,
  addField,
  removeField,
  editField,
  setField,
}: FormBuilderProps) {
  const { editMode } = useEditModeContext();

  return (
    /** @TODO what about a form element for semantic accuracy */
    <section className="flex flex-col gap-4">
      {fieldMatrix.map((row, rowIndex) => {
        if (row === undefined) return; // in case sparse

        return (
          <FieldGroup
            key={rowIndex}
            className="flex flex-row flex-wrap items-center gap-4"
          >
            {row.map((field, columnIndex) => {
              if (field === undefined) return; // in case sparse

              switch (field.type) {
                case 'checkbox':
                  return (
                    <GeneratorCheckbox
                      /** @TODO prefer using field-id from the database */
                      key={`${String(rowIndex)}-${String(columnIndex)}`}
                      {...{
                        setField,
                        editField,
                        removeField,
                        field,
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
                        setField,
                        editField,
                        removeField,
                        field,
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
                        setField,
                        editField,
                        removeField,
                        field,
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
                        setField,
                        editField,
                        removeField,
                        field,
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
              <AddFieldPopover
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
            <Separator />
          </FieldGroup>
        );
      })}
      <div>
        {/* add a row */}
        {editMode && (
          <AddFieldPopover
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
