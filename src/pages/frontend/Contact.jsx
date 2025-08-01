import React from 'react';

const Contact = () => {
  return (
    <>
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">Liên Hệ Chúng Tôi</h2>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Map Embed */}
            <div className="overflow-hidden rounded-lg shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.746776096385!2d106.77242407468411!3d10.830680489321376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317526ffdc466379%3A0x89b09531e82960d!2zMjAgVMSDbmcgTmjGoW4gUGjDuiwgUGjGsOG7m2MgTG9uZyBCLCBRdeG6rW4gOSwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oIDcwMDAwMCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1692683712719!5m2!1svi!2s"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <div className="mb-4">
                <label htmlFor="name" className="text-gray-700 font-semibold text-lg">Họ tên</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="mt-2 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập họ tên"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="phone" className="text-gray-700 font-semibold text-lg">Điện thoại</label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  className="mt-2 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập điện thoại"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="text-gray-700 font-semibold text-lg">Email</label>
                <input
                  type="text"
                  name="email"
                  id="email"
                  className="mt-2 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập email"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="title" className="text-gray-700 font-semibold text-lg">Tiêu đề</label>
                <input
                  type="text"
                  name="title"
                  id="title" className="mt-2 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập tiêu đề"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="detail" className="text-gray-700 font-semibold text-lg">Nội dung</label>
                <textarea
                  name="detail"
                  id="detail"
                  className="mt-2 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập nội dung liên hệ"
                  rows="5"
                ></textarea>
              </div>
              <div className="mt-4">
                <button className="bg-blue-600 text-white p-3 w-full rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300">
                  Gửi liên hệ
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
