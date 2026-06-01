import { useClasses } from '../hooks/useClasses';
import { useEtudiants } from '../hooks/useEtudiants';
import { useModal } from '../hooks/useModal';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import { EtudiantForm } from '../components/forms/EtudiantForm';
import type { Etudiant, EtudiantInput } from '../types';
import './Page.css';

export function EtudiantsPage() {
  const { etudiants, loading, error, create, update, remove } = useEtudiants();
  const { classes } = useClasses();
  const modal = useModal<Etudiant>();

  const handleSubmit = async (input: EtudiantInput) => {
    if (modal.editing) {
      await update(modal.editing._id, input);
    } else {
      await create(input);
    }
    modal.close();
  };

  const handleDelete = async (etudiant: Etudiant) => {
    if (
      window.confirm(
        `Supprimer ${etudiant.prenom} ${etudiant.nom} ?`,
      )
    ) {
      await remove(etudiant._id);
    }
  };

  const columns: Column<Etudiant>[] = [
    { header: 'Prénom', render: (e) => e.prenom },
    { header: 'Nom', render: (e) => e.nom },
    { header: 'Âge', render: (e) => e.age },
    {
      header: 'Classe',
      render: (e) => e.classeid?.nomClasse ?? '—',
    },
    {
      header: 'Actions',
      render: (e) => (
        <div className="page__actions">
          <Button variant="secondary" onClick={() => modal.openEdit(e)}>
            Éditer
          </Button>
          <Button variant="danger" onClick={() => handleDelete(e)}>
            Supprimer
          </Button>
        </div>
      ),
    },
  ];

  return (
    <section>
      <header className="page__header">
        <h1>Étudiants</h1>
        <Button onClick={modal.openCreate} disabled={classes.length === 0}>
          + Ajouter un étudiant
        </Button>
      </header>

      {classes.length === 0 && (
        <div className="page__hint">
          Créez d'abord une classe avant d'ajouter des étudiants.
        </div>
      )}
      {error && <div className="page__error">{error}</div>}
      {loading ? (
        <p className="page__loading">Chargement…</p>
      ) : (
        <Table
          columns={columns}
          rows={etudiants}
          rowKey={(e) => e._id}
          emptyMessage="Aucun étudiant pour le moment"
        />
      )}

      <Modal
        isOpen={modal.isOpen}
        title={modal.editing ? "Modifier l'étudiant" : 'Nouvel étudiant'}
        onClose={modal.close}
      >
        <EtudiantForm
          initial={modal.editing}
          classes={classes}
          onSubmit={handleSubmit}
          onCancel={modal.close}
        />
      </Modal>
    </section>
  );
}
