import Modal from 'antd/es/modal/Modal'
import MemberForm from './MemberForm'

type MemberUpdateModalProps = {
  open?: boolean
  onConfirm?: () => void
  onClose?: () => void
  isAdmin?: boolean
}

const MemberUpdateModal = ({
  open,
  onConfirm,
  onClose,
}: MemberUpdateModalProps) => {

  return (
    <Modal open={open} onOk={onConfirm} onCancel={onClose}>
      <MemberForm/>
    </Modal>
  )
}

export default MemberUpdateModal