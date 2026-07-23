'use client';

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import type {
  EditFieldBound,
  FieldMap,
  RemoveFieldBound,
} from './GeneratorComponents';
import { useEditModeContext } from '../_contexts/EditModeProvider';
import { useState } from 'react';
import { fieldForms } from './FieldForm';

interface FieldContextMenuProps<T extends keyof FieldMap> {
  field: FieldMap[T];
  fieldType: T;
  editFieldBound: EditFieldBound<T>;
  removeFieldBound: RemoveFieldBound;
  children: React.ReactNode;
}
export default function FieldContextMenu({
  field,
  fieldType,
  editFieldBound,
  removeFieldBound,
  children,
}:
  | FieldContextMenuProps<'checkbox'>
  | FieldContextMenuProps<'number'>
  | FieldContextMenuProps<'text'>
  | FieldContextMenuProps<'select'>) {
  const { editMode } = useEditModeContext();

  // dialog placed separately to avoid accessibility problems of nesting
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return editMode ? (
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuItem
              onClick={() => {
                setIsDialogOpen(true);
              }}
            >
              Edit
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem
              variant="destructive"
              onClick={async () => {
                if (confirm('Are you sure you want to delete this field?'))
                  await removeFieldBound();
              }}
            >
              Delete
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>

      {/* Edit Dialog */}
      {(() => {
        // explicitly roll since TS fails to narrow types otherwise
        switch (fieldType) {
          case 'number': {
            const FieldForm = fieldForms[fieldType];
            return (
              <FieldForm
                {...{
                  mode: 'EDIT',
                  editFieldBound,
                  isDialogOpen,
                  setIsDialogOpen,
                  uiField: field,
                }}
              />
            );
          }
          case 'checkbox': {
            const FieldForm = fieldForms[fieldType];
            return (
              <FieldForm
                {...{
                  mode: 'EDIT',
                  editFieldBound,
                  isDialogOpen,
                  setIsDialogOpen,
                  uiField: field,
                }}
              />
            );
          }
          case 'text': {
            const FieldForm = fieldForms[fieldType];
            return (
              <FieldForm
                {...{
                  mode: 'EDIT',
                  editFieldBound,
                  isDialogOpen,
                  setIsDialogOpen,
                  uiField: field,
                }}
              />
            );
          }
          case 'select': {
            const FieldForm = fieldForms[fieldType];
            return (
              <FieldForm
                {...{
                  mode: 'EDIT',
                  editFieldBound,
                  isDialogOpen,
                  setIsDialogOpen,
                  uiField: field,
                }}
              />
            );
          }
        }
      })()}
    </>
  ) : (
    children
  );
}
