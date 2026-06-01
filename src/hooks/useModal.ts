import { useState } from 'react';

/**
 * Drives an add/edit modal: tracks whether it is open and which entity (if any)
 * is being edited. `editing === null` means "create" mode.
 */
export function useModal<T>() {
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);

  const openCreate = () => {
    setEditing(null);
    setIsOpen(true);
  };

  const openEdit = (entity: T) => {
    setEditing(entity);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setEditing(null);
  };

  return { isOpen, editing, openCreate, openEdit, close };
}
