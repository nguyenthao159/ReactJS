import React, { useEffect, useState } from "react";
import ProductService from "../../../services/ProductServices";
import ProductSaleService from "../../../services/ProductSaleServices";
const ProductSaleCreate = () => {
    // Lấy danh sách sản phẩm
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const result = await ProductService.index();
            setProducts(result.products);
        };

        fetchProducts();
    }, []);

    // State cho các trường
    const [product_id, setProductId] = useState(null);
    const [date_begin, setDateBegin] = useState(null);
    const [date_end, setDateEnd] = useState(null);
    const [price_sale, setPriceSale] = useState(0);

    // Hàm format lại ngày tháng
    const formatDateTime = (strdate) => {
        if (strdate !== null) {
            const arr = strdate.split("T");
            return arr.join(" ") + ":00";
        }
        return strdate;
    };

    // Xử lý submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        const productsale = {
            product_id: product_id,
            date_begin: formatDateTime(date_begin),
            date_end: formatDateTime(date_end),
            price_sale: price_sale
        };

        try {
            const result = await ProductSaleService.create(productsale);
            console.log(result); // Xử lý kết quả sau khi tạo thành công
        } catch (error) {
            console.error('Error creating product sale:', error); // Bắt lỗi nếu có
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Chọn sản phẩm:</label>
                <select onChange={(e) => setProductId(e.target.value)} value={product_id}>
                    <option value="">Chọn sản phẩm</option>
                    {products.map((product) => (
                        <option key={product.id} value={product.id}>
                            {product.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label>Ngày bắt đầu:</label>
                <input
                    type="datetime-local"
                    value={date_begin || ''}
                    onChange={(e) => setDateBegin(e.target.value)}
                />
            </div>

            <div>
                <label>Ngày kết thúc:</label>
                <input
                    type="datetime-local"
                    value={date_end || ''}
                    onChange={(e) => setDateEnd(e.target.value)}
                />
            </div>

            <div>
                <label>Giá khuyến mãi:</label>
                <input
                    type="number"
                    value={price_sale}
                    onChange={(e) => setPriceSale(e.target.value)}
                />​
                </div>

<button type="submit">Tạo khuyến mãi</button>
</form>
);
};

export default ProductSaleCreate;