'use client';

import { useState } from 'react';
import {
  type AddField,
} from './GeneratorComponents';
import { Button } from '@/components/ui/button';

interface AddGeneratorProps extends FieldCoords {
  addField: AddField;
}

/** adds a new field */
export default function AddGenerator({
  addField,
  row,
  column,
}: AddGeneratorProps) {
  const [showAddMenu, setShowAddMenu] = useState(false);

  return (
    <div>
      {/** @TODO trigger popup/popover */}
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          setShowAddMenu(!showAddMenu);
        }}
      >
        Add New Field
      </Button>
    </div>
  );
}
