
import Logo from "../../asset/image/logocuoi.png";
import banner1 from "../../asset/image/Slider1.png";
import banner2 from "../../asset/image/Slider2.png";
import "../../App.css"
import { ShoppingCartIcon } from "@heroicons/react/outline";
const Home=()=> {
  const list_item=document.querySelectorAll("#slider-item");
  list_item.forEach((item,index)=> {
    console.log(item);
    if(index===0){
      item.classList.add("active");
    }
  });
  const handlePrev =()=> {}
  const handleNext =()=> {}
  return (
    <>
      <header>
        <div className="bg-gray-300 p-2 text-white">
          <div className="container mx-auto py-2">
            <div className="flex flex-row justify-between items-center">
              <div className="basis-4/12 md:basis-4/12">
                <img src={Logo} style={{ width: "150px" }} alt="logo" />{" "}
              </div>
              <div className="basis-4/12 md:basis-4/12">
                <ul className="flex flex-row justify-between">
                  <li>
                    <a className="link-item">Trang chu</a>
                  </li>
                  <li>
                    <a className="link-item">San pham</a>
                  </li>
                  <li>
                    <a className="link-item">Gioi thieu</a>
                  </li>
                  <li>
                    <a className="link-item">Bai viet</a>
                  </li>
                </ul>
              </div>
              <div className="basis-4/12 md:basis-4/12 flex flex-row justify-end">
              <svg 
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="size-6"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                    />
                  </svg>
                  <div className="ml-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="size-6"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                  </div>
                  <div className="relative ml-5">
                    <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                  </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main>
        <div className="relative w-full h-screen overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src={banner1}
              alt="Banner 1"
              className="absolute object-cover w-90 h-90 banner1"
            />
            <img
              src={banner2}
              alt="Banner 2"
              className="absolute object-cover w-90 h-90 banner2"
            />
          </div>
        </div>
        <div className="container mx-auto">
          <h1 className="text-center py-2 text-4xl underline">FASHION NEW</h1>
          <div className="grid grid-cols-4 gap-4">
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://aodaitailoc.com/wp-content/uploads/2022/08/Vay-cuoi-lua-la-gi.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 1</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.500.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>{" "}
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Phong cách và tinh tế cho ngày
                cưới của bạn.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>

            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://i.etsystatic.com/23278384/r/il/22774e/2867169193/il_300x300.2867169193_4k5d.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 2</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.300.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>{" "}
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://img.veaul.com/catalog/product/1/0/10026_1_1/simg/amazing-unique-champagne-satin-wedding-dresses-2020-a-line-princess-strapless-detachable-3-4-sleeve-backless-court-train-ruffle.jpg@600w.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 3</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.700.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://img.veaul.com/product/24e0c8f5e688c9bb6c1ebaa24753ebc9/victorian-style-champagne-bridal-wedding-dresses-2020-ball-gown-see-through-scoop-neck-puffy-long-sleeve-backless-appliques-sequins-cathedral-train-ruffle-560x560.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 4</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.900.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://img.veaul.com/catalog/product/0/7/07037_1/simg/elegant-champagne-bridal-wedding-dresses-2020-ball-gown-off-the-shoulder-short-sleeve-backless-sequins-beading-glitter-tulle-cathedral-train-ruffle.jpg@600w.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 5</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.600.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://th.bing.com/th/id/OIP.gPTS_UiR9dLUogUX43w6TgHaHa?w=570&h=570&rs=1&pid=ImgDetMain"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 6</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :2.000.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-104">
              <img
                src="https://img.veaul.com/product/4609c1dfb4fdca2767efc10d19b9841f/vintage-retro-white-bridal-wedding-dresses-2021-ball-gown-square-neckline-1-2-sleeves-backless-appliques-lace-beading-cathedral-train-ruffle-560x560.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 7</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.200.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
            <div className="border-2 inline-block bg-gray-300 text-white py-2 px-4 r110ounded hover:bg-blue-600 transition-all ease-in-out  hover:-translate-y-1 hover:scale-10">
              <img
                src="https://img.veaul.com/product/cd09739b85da9925404afab99b51e275/victorian-style-ivory-see-through-bridal-wedding-dresses-2020-ball-gown-high-neck-puffy-long-sleeve-backless-appliques-sequins-beading-cathedral-train-ruffle-560x560.jpg"
                alt="logo"
                className="object-cover w-full h-50"
              />
              <h2 className="">Vay Cuoi 8</h2>
              <div className="flex w-full  items-center justify-between">
                <div>Giá :1.100.000 VND</div>
                <div className="relative">
                  <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
                </div>
              </div>
              <p class="text-gray-600 mb-4">
                Mô tả ngắn gọn về váy cưới này. Đơn giản nhưng quyến rũ cho ngày
                trọng đại.
              </p>
              <a href="#" class="text-blue-500 hover:underline">
                Xem Chi Tiết
              </a>
            </div>
          </div>
          <section class="bg-white shadow-md rounded-lg p-8 mb-12">
            <h2 class="text-2xl font-semibold mb-6">
              Chào Mừng Bạn Đến Với Bộ Sưu Tập Đồ Cưới Của Chúng Tôi
            </h2>
            <p class="text-gray-700 mb-6">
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
          </section>
        </div>
      </main>
      <footer class="bg-gray-800 text-white py-6 mt-10">
        <div className="ml-5">
          <h3 class="widgettilte">CHÚNG TÔI LÀ AI ?</h3>
          <div className="col-md-3">
            <img src={Logo} style={{ width: "150px" }} alt="logo" />
          </div>
          <i class="pt-1">
            Chào mừng đến với Your Wedding - nơi tạo ra những khoảnh khắc đẹp
            nhất của cuộc đời bạn! Ở Your Wedding, chúng tôi hiểu rằng mỗi đám
            cưới là một câu chuyện riêng biệt, và chúng tôi cam kết ghi lại
            những khoảnh khắc đặc biệt của bạn với sự tinh tế và độ chuyên
            nghiệp tuyệt đối. Với sự đam mê và kinh nghiệm, chúng tôi không chỉ
            là những nhà nhiếp ảnh mà còn là những người tạo ra những tác phẩm
            nghệ thuật đẹp nhất từ ngày quan trọng của bạn.
          </i>
          <p>Địa chỉ: 8/60,Đường 147, P.Phước Long B ,Q9,TP. Thủ Đức</p>
          <p>
            Điện thoại: 0364035460 (call, zalo) -
            Email:nguyenthaoken159@gmail.com
          </p>
        </div>
        <div class="container mx-auto px-4 text-center">
          <p>&copy; Thiết kế bởi: Nguyễn Thị Thu Thảo- Phone: 0364035460</p>
          <div class="mt-4">
            <a href="#" class="text-blue-400 hover:underline">
              Chính Sách Quyền Riêng Tư
            </a>{" "}
            |
            <a href="#" class="text-blue-400 hover:underline">
              Điều Khoản Sử Dụng
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;
