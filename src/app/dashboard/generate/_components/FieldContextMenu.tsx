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
  fieldType: T;
  editFieldBound: EditFieldBound<T>;
  removeFieldBound: RemoveFieldBound;
  children: React.ReactNode;
}
export default function FieldContextMenu<T extends keyof FieldMap>({
  fieldType,
  editFieldBound,
  removeFieldBound,
  children,
}: FieldContextMenuProps<T>) {
  const { editMode } = useEditModeContext();

  // dialog placed separately to avoid accessibility problems of nesting
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const FieldForm = fieldForms[fieldType];

  return editMode ? (
    <>
      <ContextMenu>
        <ContextMenuTrigger>{children}</ContextMenuTrigger>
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
      {/* @ts-expect-error -- TS fails to infer Generic compatibility (fieldType/editFieldBound) */}
      <FieldForm
        {...{
          mode: 'EDIT',
          editFieldBound,
          isDialogOpen,
          setIsDialogOpen,
        }}
      />
    </>
  ) : (
    children
  );
}
