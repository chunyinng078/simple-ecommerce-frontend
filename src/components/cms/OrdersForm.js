const OrdersForm = () => {
    const [order, setOrderData] = useState({
        orderID: '',
        orderDate: '',
        orderStatus: '',
        orderTotal: '',
        orderCust: '',
        orderRemarks: '',
    });

    const handleChange = (e) => {
        setOrderData({
            ...order,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(order);
    };
      
    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            <div>
                <label className="block text-sm font-medium text-gray-700">Order id</label>
                <input type="text" name="slug" value={order.slug} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">SEO</label>
                <input type="text" name="seo" value={order.seo} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Product Image URL</label>
                <input type="text" name="productImage" value={order.productImage} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Product Name</label>
                <input type="text" name="productName" value={order.productName} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Product Description</label>
                <textarea name="productDescription" value={order.productDescription} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
            <label className="block text-sm font-medium text-gray-700">Quant</label>
            <input type="text" name="quantaty" value={order.quantaty} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />

            </div>
            <div>
                <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Submit</button>
            </div>
        </form>
    );
};
export default OrdersForm;