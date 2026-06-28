import { Modal } from "antd";
import ButtonCore from "@/components/button";
import { CloseOutlined } from "@ant-design/icons";
import { useAppStore } from "../../stores";

const NotiAuth = () => {
  const { notiAuth, toggleNotiAuth } = useAppStore();

  const onClose = () => {
    toggleNotiAuth(false);
  };

  return (
    <Modal
      open={notiAuth}
      centered
      className="flex flex-col justify-center items-center"
      closable={{ "aria-label": "Close Button" }}
    >
      <div className="flex justify-end w-full">
        <ButtonCore onClick={onClose} variant="bg-transparent" className="p-2">
          <CloseOutlined className="text-lg" />
        </ButtonCore>
      </div>
      <h3 className="text-2xl font-bold mb-3 text-center">Thông báo</h3>
      <p className="text-sm mb-6 text-center">
        Vui lòng đăng nhập để sử dụng tính năng này
      </p>
      <div className="flex gap-4">
        <ButtonCore className="flex-1">Đăng nhập</ButtonCore>
        <ButtonCore variant="outline" className="flex-1">
          Đăng ký
        </ButtonCore>
      </div>
    </Modal>
  );
};
export default NotiAuth;
