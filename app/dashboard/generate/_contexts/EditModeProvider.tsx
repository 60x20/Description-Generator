'use client';

import { createContext, useContext, useState } from 'react';

const EditModeContext = createContext<EditModeContext | null>(null);

interface EditModeContext {
  editMode: boolean;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function EditModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  /** @TODO save user preference */
  const [editMode, setEditMode] = useState(true);

  return (
    <EditModeContext value={{ editMode, setEditMode }}>
      {children}
    </EditModeContext>
  );
}

export function useEditModeContext() {
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  return useContext(EditModeContext)!;
}
