'use client';

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import type { RemoveFieldBound } from './GeneratorComponents';

interface FieldContextMenuProps {
  removeFieldBound: RemoveFieldBound;
  children: React.ReactNode;
}
export default function FieldContextMenu({
  children,
  removeFieldBound,
}: FieldContextMenuProps) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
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
  );
}
