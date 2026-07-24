'use client';

import { createContext, useContext, useState } from 'react';

const EditModeContext = createContext<EditModeContext | null>(null);

interface EditModeContext {
  editMode: boolean;
  updateEditMode: (editMode: boolean) => void;
}

function parseEditMode(
  editModeCookie: EditModeProviderProps['editModeCookie'],
): boolean {
  if (editModeCookie === 'false') return false;
  return true;
}
function setEditModeCookie(editMode: boolean) {
  document.cookie = `editMode=${editMode}; path=/dashboard; max-age=31536000; SameSite=Lax`;
}

interface EditModeProviderProps {
  children: React.ReactNode;
  editModeCookie: string | undefined;
}
export default function EditModeProvider({
  children,
  editModeCookie,
}: EditModeProviderProps) {
  const [editMode, setEditMode] = useState(() => parseEditMode(editModeCookie));
  function updateEditMode(newEditMode: boolean) {
    setEditMode(newEditMode);
    setEditModeCookie(newEditMode);
  }

  return (
    <EditModeContext value={{ editMode, updateEditMode }}>
      {children}
    </EditModeContext>
  );
}

export function useEditModeContext() {
  return useContext(EditModeContext)!;
}
