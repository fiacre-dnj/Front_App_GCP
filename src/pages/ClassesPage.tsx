import { useClasses } from '../hooks/useClasses';
import { useModal } from '../hooks/useModal';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import { ClasseForm } from '../components/forms/ClasseForm';
import type { Classe, ClasseInput } from '../types';
import './Page.css';

export function ClassesPage() {
  const { classes, loading, error, create, update, remove } = useClasses();
  const modal = useModal<Classe>();

  const handleSubmit = async (input: ClasseInput) => {
    if (modal.editing) {
      await update(modal.editing._id, input);
    } else {
      await create(input);
    }
    modal.close();
  };

  const handleDelete = async (classe: Classe) => {
    if (window.confirm(`Supprimer la classe "${classe.nomClasse}" ?`)) {
      await remove(classe._id);
    }
  };

  const columns: Column<Classe>[] = [
    { header: 'Nom de la classe', render: (c) => c.nomClasse },
    {
      header: 'Actions',
      render: (c) => (
        <div className="page__actions">
          <Button variant="secondary" onClick={() => modal.openEdit(c)}>
            Éditer
          </Button>
          <Button variant="danger" onClick={() => handleDelete(c)}>
            Supprimer
          </Button>
        </div>
      ),
    },
  ];

  return (
    <section>
      <header className="page__header">
        <h1>Classes</h1>
        <Button onClick={modal.openCreate}>+ Ajouter une classe</Button>
      </header>

      {error && <div className="page__error">{error}</div>}
      {loading ? (
        <p className="page__loading">Chargement…</p>
      ) : (
        <Table
          columns={columns}
          rows={classes}
          rowKey={(c) => c._id}
          emptyMessage="Aucune classe pour le moment"
        />
      )}

      <Modal
        isOpen={modal.isOpen}
        title={modal.editing ? 'Modifier la classe' : 'Nouvelle classe'}
        onClose={modal.close}
      >
        <ClasseForm
          initial={modal.editing}
          onSubmit={handleSubmit}
          onCancel={modal.close}
        />
      </Modal>
    </section>
  );
}
