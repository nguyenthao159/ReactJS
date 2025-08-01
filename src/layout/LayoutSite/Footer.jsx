import React from 'react';
import Logo from "../../asset/image/logocuoi.png";
import MenuFooter from "./MenuFooter";

const Footer = () => {
  return (
    <footer className="bg-gray-600 text-white py-8 mt-10">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row justify-between">
        <div className="lg:w-1/3 mb-6 lg:mb-0">
          <h3 className="text-xl font-semibold mb-4">CHÚNG TÔI LÀ AI?</h3>
          <div className="mb-4">
            <img src={Logo} className="w-36" alt="logo" />
          </div>
          <p className="text-sm italic mb-4">
            Chào mừng đến với Your Wedding - nơi tạo ra những khoảnh khắc đẹp nhất của cuộc đời bạn! Ở Your Wedding, chúng tôi hiểu rằng mỗi đám cưới là một câu chuyện riêng biệt, và chúng tôi cam kết ghi lại những khoảnh khắc đặc biệt của bạn với sự tinh tế và độ chuyên nghiệp tuyệt đối. Với sự đam mê và kinh nghiệm, chúng tôi không chỉ là những nhà nhiếp ảnh mà còn là những người tạo ra những tác phẩm nghệ thuật đẹp nhất từ ngày quan trọng của bạn.
          </p>
          <p className="text-sm">Địa chỉ: 8/60, Đường 147, P.Phước Long B, Q9, TP. Thủ Đức</p>
          <p className="text-sm">Điện thoại: 0364035460 (call, zalo) - Email: nguyenthaoken159@gmail.com</p>
        </div>

        <div className="lg:w-1/6 mb-6 lg:mb-0">
          <h3 className="text-xl font-semibold mb-4">Liên hệ</h3>
          <MenuFooter />
        </div>

        <div className="lg:w-1/6 mb-6 lg:mb-0 text-center lg:text-right">
          <h3 className="text-xl font-semibold mb-4">Lượt truy cập</h3>
          <p className="text-lg font-bold">99999 lượt</p>
        </div>
      </div>

      <div className="text-center mt-8 border-t border-gray-500 pt-4">
        <p>&copy; Thiết kế bởi: Nguyễn Thị Thu Thảo - Phone: 0364035460</p>
        <div className="mt-4">
          <a href="#" className="text-blue-400 hover:underline mx-2">
            Chính Sách Quyền Riêng Tư
          </a>
          |
          <a href="#" className="text-blue-400 hover:underline mx-2">
            Điều Khoản Sử Dụng
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
