import Button from '@/components/Button';
import { Modal } from 'react-bootstrap';

export default function ConfirmModal({
  show,
  onHide,
  onExited,
  recipientName,
  recipientPhone,
  recipientAddress,
  handleConfirmSubmit,
}) {
  return (
    <Modal
      show={show}
      onHide={onHide}
      onExited={onExited}
      className="confirm-modal"
      aria-labelledby="confirmModalLabel"
      centered
    >
      <Modal.Header className="justify-content-center border-bottom-0 px-0 pt-8 pt-lg-12 pb-0">
        <Modal.Title className="h4 fs-lg-3 text-primary-700" id="confirmModalLabel">
          貼心提醒
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center px-0 pt-4 pb-6 py-lg-8">
        <p className="fs-6 noto-serif-tc text-neutral-700 mb-1">訂單送出後，將無法修改！</p>
        <p className="fs-6 noto-serif-tc text-neutral-700 mb-3">請再次確認您的收件資訊</p>
        <p className="fs-8 text-neutral-400 mb-1">收件資訊</p>
        <div className="d-flex justify-content-center mb-1 mb-lg-2">
          <p className="h5 fs-lg-4 text-danger me-3">{recipientName}</p>
          <p className="h5 fs-lg-4 text-danger">{recipientPhone}</p>
        </div>
        <p className="h5 fs-lg-4 text-danger">{recipientAddress}</p>
      </Modal.Body>
      <Modal.Footer className="flex-column flex-lg-row-reverse align-items-stretch border-top-0 border-top-lg gap-3 gap-lg-4 pb-8 pb-lg-12 pt-0 pt-lg-8 px-0">
        <Button
          type="button"
          variant="filled-primary"
          shape="pill"
          size="lg"
          className="flex-grow-1 m-0"
          onClick={handleConfirmSubmit}
        >
          確認送出
        </Button>
        <Button
          type="button"
          variant="outline-neutral"
          shape="pill"
          size="lg"
          className="flex-grow-1 m-0"
          onClick={onHide}
        >
          繼續編輯
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
