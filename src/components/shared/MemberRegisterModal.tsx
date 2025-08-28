import Modal from 'antd/es/modal/Modal'
import MemberForm from './MemberForm'

type MemberRegisterModalProps = {
  open?: boolean
  onConfirm?: () => void
  onClose?: () => void
  isAdmin?: boolean
}

const MemberRegisterModal = ({
  open,
  onConfirm,
  onClose,
}: MemberRegisterModalProps) => {

  return (
    <Modal open={open} onOk={onConfirm} onCancel={onClose}>
      <MemberForm isAdmin/>
    </Modal>
  )
}

export default MemberRegisterModal