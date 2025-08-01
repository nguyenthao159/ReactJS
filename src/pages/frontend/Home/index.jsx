import "../../../App.css";
import ProductNew from "../Home/ProductNew";
import FlashSale from "../Home/FlashSale";
import ProductBestSaller from "../Home/ProductBestSeller";
import Sliders from "./Slider";
import PostNew from "./PostNew";
const Home = () => {
  const list_item = document.querySelectorAll("#slider-item");
  list_item.forEach((item, index) => {
    console.log(item);
    if (index === 0) {
      item.classList.add("active");
    }
  });
  return (
    <>
      <main>
        
        <Sliders/>
        <ProductNew />
        <FlashSale/>
        <ProductBestSaller/>
        <PostNew/>
        <div className="container mx-auto">
          <main>
            <div className="container mx-auto mt-6">
              <h2 className="text-center text-md font-bold mb-4">
                MÃ GIẢM GIÁ ĐẶC BIỆT
              </h2>
              <div className="flex justify-center space-x-3">
                <div className="border-2 border-dashed border-red-500 p-4 rounded-lg bg-yellow-100 text-center w-fullspace-x-3">
                  <h3 className="text-lg font-bold text-red-600 mb-1">
                    MÃ GIẢM GIÁ 40K
                  </h3>
                  <p className="text-xs font-medium">
                    Giảm 40.000 VND trên tất cả sản phẩm
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    *Áp dụng cho đơn hàng từ 600.000 VND
                  </p>
                  <button className="mt-3 bg-blue-800 text-white px-3 py-1 rounded-lg hover:bg-pink-300 transition duration-300 ease-in-out">
                    Sử dụng mã
                  </button>
                </div>
                <div className="border-2 border-dashed border-red-500 p-4 rounded-lg bg-yellow-100 text-center w-fullspace-x-3">
                  <h3 className="text-lg font-bold text-red-600 mb-1">
                    MÃ GIẢM GIÁ 20K
                  </h3>
                  <p className="text-xs font-medium">
                    Giảm 20.000 VND trên tất cả sản phẩm
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    *Áp dụng cho đơn hàng từ 200.000 VND
                  </p>
                  <button className="mt-3 bg-blue-800 text-white px-3 py-1 rounded-lg hover:bg-pink-300 transition duration-300 ease-in-out">
                    Sử dụng mã
                  </button>
                </div>
                {/* Mã 2 */}
                <div className="border-2 border-dashed border-red-500 p-4 rounded-lg bg-yellow-100 text-center w-fullspace-x-3">
                  <h3 className="text-lg font-bold text-red-600 mb-1">
                    MÃ GIẢM GIÁ 10K
                  </h3>
                  <p className="text-xs font-medium">
                    Giảm 10.000 VND trên tất cả sản phẩm
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    *Áp dụng cho đơn hàng từ 100.000 VND
                  </p>
                  <button className="mt-3 bg-blue-800 text-white px-3 py-1 rounded-lg hover:bg-pink-300 transition duration-300 ease-in-out">
                    Sử dụng mã
                  </button>
                </div>
              </div>
            </div>
          </main>
          
          {/* <section class="text-white bg-gray-500 mt-10 shadow-md rounded-lg p-8 mb-12">
            <h2 class="text-2xl font-semibold mb-6">
              Chào Mừng Bạn Đến Với Bộ Sưu Tập Đồ Cưới Của Chúng Tôi
            </h2>
            <p class="text-white mb-6">
              Chúng tôi cung cấp những bộ đồ cưới tinh tế, sang trọng và phù hợp
              với mọi phong cách. Khám phá bộ sưu tập của chúng tôi để tìm kiếm
              chiếc váy cưới hoàn hảo cho ngày trọng đại của bạn!
            </p>
            <a
              href="#"
              class="inline-block bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
            >
              Xem Bộ Sưu Tập
            </a>
          </section> */}
        </div>
      </main>
    </>
  );
};

export default Home;
