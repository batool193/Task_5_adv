import { Button, Modal } from "react-bootstrap";

interface DeleteModalProps {
  show: boolean;
  onHide: () => void;
  onDelete: () => void;
}

const DeleteModal = ({ show, onHide, onDelete }: DeleteModalProps) => {
  return (
    <Modal show={show} onHide={onHide} animation={false}>
      <Modal.Body>Are you sure you want to delete the product?</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          No
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            onDelete();
            onHide(); 
          }}
        >
          Yes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DeleteModal;
