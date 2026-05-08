import { useState, useEffect } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
import BookingsTab from './BookingsTab';
import OrdersTab from './OrdersTab';
import ApplicationsTab from './ApplicationsTab';
import MessagesTab from './MessagesTab';
import CrmTab from './CrmTab';
import SubscribersTab from './SubscribersTab';

// Force reload
const AdminDashboard = () => {
    // Tab state: 'crm', 'products', 'trainers', 'offerings', 'bookings', 'orders', 'applications', 'messages'
    const [activeTab, setActiveTab] = useState('crm');

    // --- OFFERINGS STATE ---
    const [offeringFormData, setOfferingFormData] = useState({
        title: '',
        dsc: '',
        long_dsc: '',
        price: '',
        discount: '',
        category: 'service', // Default
        img: ''
    });
    const [offerings, setOfferings] = useState([]);
    const [fetchingOfferings, setFetchingOfferings] = useState(true);
    const [offeringImageFile, setOfferingImageFile] = useState(null);
    const [editingOfferingId, setEditingOfferingId] = useState(null);

    // --- PRODUCTS STATE ---
    const [productFormData, setProductFormData] = useState({
        title: '',
        dsc: '',
        price: '',
        category: 'oils',
        img: '',
        discount: ''
    });
    const [products, setProducts] = useState([]);
    const [fetchingProducts, setFetchingProducts] = useState(true);
    const [productImageFile, setProductImageFile] = useState(null);
    const [editingProductId, setEditingProductId] = useState(null);

    // --- TRAINERS STATE ---
    const [trainerFormData, setTrainerFormData] = useState({
        name: '',
        role: '',
        price: '',
        phone: '',
        email: '',
        description: '',
        img: ''
    });
    const [trainers, setTrainers] = useState([]);
    const [fetchingTrainers, setFetchingTrainers] = useState(true);
    const [trainerImageFile, setTrainerImageFile] = useState(null);
    const [editingTrainerId, setEditingTrainerId] = useState(null);

    // --- APPLICATIONS STATE ---
    const [applications, setApplications] = useState([]);
    const [fetchingApplications, setFetchingApplications] = useState(true);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchProducts();
        fetchTrainers();
        fetchOfferings();
    }, []);

    // --- SHARED HELPERS ---
    const uploadImage = async (file) => {
        const formData = new FormData();
        formData.append('image', file);

        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Error uploading image:', errorData);
            throw new Error(errorData.error || 'Failed to upload image');
        }

        const data = await response.json();
        return data.url; // Still relative: /uploads/...
    };

    // Helper to get image URL for rendering
    const getImageUrl = (path) => {
        if (!path) return null;
        if (path.startsWith('http')) return path;
        // If it starts with /api or /uploads, it's a relative path that should be proxied
        return path; 
    };


    // --- APPLICATIONS HANDLERS ---
    const fetchApplications = async () => {
        try {
            setFetchingApplications(true);
            const response = await fetch('/api/job-applications');
            if (response.ok) {
                const data = await response.json();
                setApplications(data);
            }
        } catch (error) {
            console.error("Error fetching job applications:", error);
        } finally {
            setFetchingApplications(false);
        }
    };

    // --- PRODUCT HANDLERS ---
    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products');
            if (response.ok) {
                const data = await response.json();
                setProducts(data);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setFetchingProducts(false);
        }
    };

    const handleProductChange = (e) => {
        setProductFormData({ ...productFormData, [e.target.name]: e.target.value });
    };

    const handleProductImageChange = (e) => {
        const file = e.target.files[0];
        if (file) setProductImageFile(file);
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = productFormData.img;
            if (productImageFile) {
                imageUrl = await uploadImage(productImageFile);
            }

            const productData = {
                ...productFormData,
                img: imageUrl,
                discount: productFormData.discount ? Number(productFormData.discount) : 0
            };

            const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
            const method = editingProductId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `Failed to ${editingProductId ? 'update' : 'add'} product`);
            }

            alert(`Product ${editingProductId ? 'updated' : 'added'} successfully!`);
            setProductFormData({ title: '', dsc: '', price: '', category: 'oils', img: '', discount: '' });
            setProductImageFile(null);
            setEditingProductId(null);
            fetchProducts();
        } catch (error) {
            console.error(error);
            alert(`Error ${editingProductId ? 'updating' : 'adding'} product: ` + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleProductDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {
            const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (response.ok) {
                setProducts(products.filter(p => p.id !== id));
                alert("Product deleted successfully");
            } else {
                alert("Failed to delete product");
            }
        } catch (error) {
            alert("Error deleting product");
        }
    };

    // --- TRAINER HANDLERS ---
    const fetchTrainers = async () => {
        try {
            setFetchingTrainers(true);
            const response = await fetch('/api/trainers');
            if (response.ok) {
                const data = await response.json();
                setTrainers(data);
            }
        } catch (error) {
            console.error("Error fetching trainers:", error);
        } finally {
            setFetchingTrainers(false);
        }
    };

    const handleTrainerChange = (e) => {
        setTrainerFormData({ ...trainerFormData, [e.target.name]: e.target.value });
    };

    const handleTrainerImageChange = (e) => {
        const file = e.target.files[0];
        if (file) setTrainerImageFile(file);
    };

    const handleTrainerSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = trainerFormData.img;
            if (trainerImageFile) {
                imageUrl = await uploadImage(trainerImageFile);
            }

            const trainerData = {
                ...trainerFormData,
                img: imageUrl
            };

            const url = editingTrainerId ? `/api/trainers/${editingTrainerId}` : '/api/trainers';
            const method = editingTrainerId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(trainerData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `Failed to ${editingTrainerId ? 'update' : 'add'} trainer`);
            }

            alert(`Trainer ${editingTrainerId ? 'updated' : 'added'} successfully!`);
            setTrainerFormData({ name: '', role: '', price: '', phone: '', email: '', description: '', img: '' });
            setTrainerImageFile(null);
            setEditingTrainerId(null);
            fetchTrainers();
        } catch (error) {
            console.error(error);
            alert(`Error ${editingTrainerId ? 'updating' : 'adding'} trainer: ` + error.message);
        } finally {
            setLoading(false);
        }
    };
    // --- OFFERING HANDLERS ---
    const fetchOfferings = async () => {
        try {
            setFetchingOfferings(true);
            const response = await fetch('/api/offerings');
            if (response.ok) {
                const data = await response.json();
                setOfferings(data);
            }
        } catch (error) {
            console.error("Error fetching offerings:", error);
        } finally {
            setFetchingOfferings(false);
        }
    };

    const handleOfferingChange = (e) => {
        setOfferingFormData({ ...offeringFormData, [e.target.name]: e.target.value });
    };

    const handleOfferingImageChange = (e) => {
        const file = e.target.files[0];
        if (file) setOfferingImageFile(file);
    };

    const handleOfferingSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = offeringFormData.img;
            if (offeringImageFile) {
                imageUrl = await uploadImage(offeringImageFile);
            }

            const offeringData = {
                ...offeringFormData,
                img: imageUrl,
                discount: offeringFormData.discount ? Number(offeringFormData.discount) : 0,
                price: offeringFormData.price ? Number(offeringFormData.price) : 0
            };

            const url = editingOfferingId ? `/api/offerings/${editingOfferingId}` : '/api/offerings';
            const method = editingOfferingId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(offeringData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `Failed to ${editingOfferingId ? 'update' : 'add'} offering`);
            }

            alert(`Offering ${editingOfferingId ? 'updated' : 'added'} successfully!`);
            setOfferingFormData({
                title: '', dsc: '', long_dsc: '', price: '', discount: '', category: 'service', img: ''
            });
            setOfferingImageFile(null);
            setEditingOfferingId(null);
            fetchOfferings();
        } catch (error) {
            console.error(error);
            alert(`Error ${editingOfferingId ? 'updating' : 'adding'} offering: ` + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOfferingDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this offering?")) return;
        try {
            const response = await fetch(`/api/offerings/${id}`, { method: 'DELETE' });
            if (response.ok) {
                setOfferings(offerings.filter(o => o.id !== id));
                alert("Offering deleted successfully");
            } else {
                alert("Failed to delete offering");
            }
        } catch (error) {
            alert("Error deleting offering");
        }
    };

    const handleTrainerDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this trainer?")) return;
        try {
            const response = await fetch(`/api/trainers/${id}`, { method: 'DELETE' });
            if (response.ok) {
                setTrainers(trainers.filter(t => t.id !== id));
                alert("Trainer deleted successfully");
            } else {
                alert("Failed to delete trainer");
            }
        } catch (error) {
            alert("Error deleting trainer");
        }
    };

    const handleEditProduct = (product) => {
        setProductFormData({
            title: product.title,
            dsc: product.dsc,
            price: product.price,
            category: product.category,
            img: product.img,
            discount: product.discount || ''
        });
        setEditingProductId(product.id);
        setActiveTab('products');
        // Scroll to form
        document.querySelector('form').scrollIntoView({ behavior: 'smooth' });
    };

    const handleEditTrainer = (trainer) => {
        setTrainerFormData({
            name: trainer.name,
            role: trainer.role,
            price: trainer.price || '',
            phone: trainer.phone || '',
            email: trainer.email || '',
            description: trainer.description || '',
            img: trainer.img || ''
        });
        setEditingTrainerId(trainer.id);
        setActiveTab('trainers');
        document.querySelector('form').scrollIntoView({ behavior: 'smooth' });
    };

    const handleEditOffering = (offering) => {
        setOfferingFormData({
            title: offering.title,
            dsc: offering.dsc,
            long_dsc: offering.long_dsc || '',
            price: offering.price || '',
            discount: offering.discount || '',
            category: offering.category,
            img: offering.img || ''
        });
        setEditingOfferingId(offering.id);
        setActiveTab('offerings');
        document.querySelector('form').scrollIntoView({ behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingProductId(null);
        setEditingTrainerId(null);
        setEditingOfferingId(null);
        setProductFormData({ title: '', dsc: '', price: '', category: 'oils', img: '', discount: '' });
        setTrainerFormData({ name: '', role: '', price: '', phone: '', email: '', description: '', img: '' });
        setOfferingFormData({ title: '', dsc: '', long_dsc: '', price: '', discount: '', category: 'service', img: '' });
        setProductImageFile(null);
        setTrainerImageFile(null);
        setOfferingImageFile(null);
    };

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold text-center mb-8 text-brand">Admin Dashboard</h1>

            {/* TABS HEADER */}
            <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'crm' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('crm')}
                >
                    CRM Dashboard
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'products' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('products')}
                >
                    Products
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'trainers' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('trainers')}
                >
                    Trainers
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'offerings' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('offerings')}
                >
                    Offerings
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'bookings' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('bookings')}
                >
                    Bookings
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'orders' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('orders')}
                >
                    Orders
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'applications' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('applications')}
                >
                    Applications
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'messages' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('messages')}
                >
                    Messages
                </button>
                <button
                    className={`py-2 px-4 font-semibold text-lg transition-colors duration-200 whitespace-nowrap ${activeTab === 'subscribers' ? 'border-b-4 border-brand text-brand' : 'text-gray-500 hover:text-brand'}`}
                    onClick={() => setActiveTab('subscribers')}
                >
                    Subscribers
                </button>
            </div>

            {/* CRM TAB CONTENT */}
            {activeTab === 'crm' && <CrmTab setActiveTab={setActiveTab} />}

            {/* ORDERS TAB CONTENT */}
            {activeTab === 'orders' && <OrdersTab />}

            {/* APPLICATIONS TAB CONTENT */}
            {activeTab === 'applications' && <ApplicationsTab />}

            {/* MESSAGES TAB CONTENT */}
            {activeTab === 'messages' && <MessagesTab />}

            {/* SUBSCRIBERS TAB CONTENT */}
            {activeTab === 'subscribers' && <SubscribersTab />}

            {/* BOOKINGS TAB CONTENT */}
            {activeTab === 'bookings' && <BookingsTab />}

            {/* PRODUCTS TAB CONTENT */}
            {activeTab === 'products' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Add Product Form */}
                    <div className="bg-white shadow-lg rounded-lg p-8 h-fit">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Product</h2>
                        <form onSubmit={handleProductSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Product Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={productFormData.title}
                                    onChange={handleProductChange}
                                    required
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    name="dsc"
                                    value={productFormData.dsc}
                                    onChange={handleProductChange}
                                    rows="3"
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={productFormData.price}
                                        onChange={handleProductChange}
                                        required
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Discount (%)</label>
                                    <input
                                        type="number"
                                        name="discount"
                                        value={productFormData.discount}
                                        onChange={handleProductChange}
                                        min="0"
                                        max="100"
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Discounted (₹)</label>
                                    <input
                                        type="number"
                                        value={productFormData.price && productFormData.discount ? Math.round(productFormData.price - (productFormData.price * productFormData.discount / 100)) : productFormData.price}
                                        readOnly
                                        className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm text-gray-500 cursor-not-allowed"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select
                                        name="category"
                                        value={productFormData.category}
                                        onChange={handleProductChange}
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    >
                                        <option value="oils">Oils</option>
                                        <option value="accessories">Accessories</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Product Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProductImageChange}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${editingProductId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400`}
                                >
                                    {loading ? (editingProductId ? 'Updating...' : 'Adding...') : (editingProductId ? 'Update Product' : 'Add Product')}
                                </button>
                                {editingProductId && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Product List */}
                    <div className="bg-white shadow-lg rounded-lg p-8">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-800">Existing Products</h2>
                            <button 
                                onClick={fetchProducts} 
                                className="p-2 text-gray-500 hover:text-brand transition-colors rounded-full hover:bg-gray-100"
                                title="Refresh Products"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </button>
                        </div>
                        {fetchingProducts ? (
                            <p className="text-center text-gray-500">Loading products...</p>
                        ) : products.length === 0 ? (
                            <p className="text-center text-gray-500">No products found.</p>
                        ) : (
                            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                                {products.map((product) => {
                                    const originalPrice = Number(product.price);
                                    const discount = Number(product.discount) || 0;
                                    const finalPrice = Math.round(originalPrice - (originalPrice * discount / 100));

                                    return (
                                        <div key={product.id} className="flex flex-col sm:flex-row items-center bg-gray-50 p-4 rounded-lg border border-gray-200 gap-4">
                                            <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden">
                                                {product.img ? (
                                                    <img src={getImageUrl(product.img)} alt={product.title} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                                                )}
                                            </div>
                                            <div className="flex-1 text-center sm:text-left">
                                                <h3 className="font-bold text-gray-800">{product.title}</h3>
                                                <p className="text-sm text-gray-600 line-clamp-2">{product.dsc}</p>
                                                <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 flex-wrap">
                                                    {discount > 0 ? (
                                                        <>
                                                            <span className="font-semibold text-brand text-lg">₹{finalPrice}</span>
                                                            <span className="text-sm text-gray-500 line-through">₹{originalPrice}</span>
                                                            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold">{discount}% OFF</span>
                                                        </>
                                                    ) : (
                                                        <span className="font-semibold text-brand text-lg">₹{originalPrice}</span>
                                                    )}
                                                    <span className="text-xs bg-gray-200 px-2 py-1 rounded-full capitalize">{product.category}</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleEditProduct(product)}
                                                className="text-blue-500 hover:text-blue-700 p-2 transition-colors mr-2"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleProductDelete(product.id)}
                                                className="text-red-500 hover:text-red-700 p-2 transition-colors"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* TRAINERS TAB CONTENT */}
            {activeTab === 'trainers' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Add Trainer Form */}
                    <div className="bg-white shadow-lg rounded-lg p-8 h-fit">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Trainer</h2>
                        <form onSubmit={handleTrainerSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Trainer Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={trainerFormData.name}
                                    onChange={handleTrainerChange}
                                    required
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Role (e.g. Yoga Instructor)</label>
                                <input
                                    type="text"
                                    name="role"
                                    value={trainerFormData.role}
                                    onChange={handleTrainerChange}
                                    required
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    name="description"
                                    value={trainerFormData.description}
                                    onChange={handleTrainerChange}
                                    rows="3"
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price (₹ / session)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={trainerFormData.price}
                                        onChange={handleTrainerChange}
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={trainerFormData.phone}
                                        onChange={handleTrainerChange}
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={trainerFormData.email}
                                    onChange={handleTrainerChange}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Trainer Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleTrainerImageChange}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${editingTrainerId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400`}
                                >
                                    {loading ? (editingTrainerId ? 'Updating...' : 'Adding...') : (editingTrainerId ? 'Update Trainer' : 'Add Trainer')}
                                </button>
                                {editingTrainerId && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Trainer List */}
                    <div className="bg-white shadow-lg rounded-lg p-8">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-800">Existing Trainers</h2>
                            <button 
                                onClick={fetchTrainers} 
                                className="p-2 text-gray-500 hover:text-brand transition-colors rounded-full hover:bg-gray-100"
                                title="Refresh Trainers"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </button>
                        </div>
                        {fetchingTrainers ? (
                            <p className="text-center text-gray-500">Loading trainers...</p>
                        ) : trainers.length === 0 ? (
                            <p className="text-center text-gray-500">No trainers found.</p>
                        ) : (
                            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                                {trainers.map((trainer) => (
                                    <div key={trainer.id} className="flex flex-col sm:flex-row items-center bg-gray-50 p-4 rounded-lg border border-gray-200 gap-4">
                                        <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center">
                                            {trainer.img ? (
                                                <img 
                                                    src={getImageUrl(trainer.img)} 
                                                    alt={trainer.name} 
                                                    className="w-full h-full object-cover" 
                                                    onError={(e) => {
                                                        console.warn(`⚠️ Trainer image failed for ${trainer.name}:`, trainer.img);
                                                        e.target.style.display = 'none'; // hide broken and show bg
                                                    }}
                                                />
                                            ) : (
                                                <div className="text-gray-400 text-xs">No Image</div>
                                            )}
                                        </div>
                                        <div className="flex-1 text-center sm:text-left">
                                            <h3 className="font-bold text-gray-800">{trainer.name}</h3>
                                            <p className="text-sm font-semibold text-brand">{trainer.role}</p>
                                            <p className="text-sm text-gray-600 line-clamp-2">{trainer.description}</p>
                                            <div className="flex flex-wrap gap-2 mt-1 text-xs text-gray-500">
                                                {trainer.price && <span>Price: ₹{trainer.price}</span>}
                                                {trainer.phone && <span>Ph: {trainer.phone}</span>}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleEditTrainer(trainer)}
                                            className="text-blue-500 hover:text-blue-700 p-2 transition-colors mr-2"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleTrainerDelete(trainer.id)}
                                            className="text-red-500 hover:text-red-700 p-2 transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* OFFERINGS TAB CONTENT */}
            {activeTab === 'offerings' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Add Offering Form */}
                    <div className="bg-white shadow-lg rounded-lg p-8 h-fit">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Service/Treatment</h2>
                        <form onSubmit={handleOfferingSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={offeringFormData.title}
                                    onChange={handleOfferingChange}
                                    required
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select
                                        name="category"
                                        value={offeringFormData.category}
                                        onChange={handleOfferingChange}
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    >
                                        <option value="service">Service</option>
                                        <option value="treatment">Treatment</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={offeringFormData.price}
                                        onChange={handleOfferingChange}
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Discount (%)</label>
                                    <input
                                        type="number"
                                        name="discount"
                                        value={offeringFormData.discount}
                                        onChange={handleOfferingChange}
                                        min="0"
                                        max="100"
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Discounted (₹)</label>
                                    <input
                                        type="number"
                                        value={offeringFormData.price && offeringFormData.discount ? Math.round(offeringFormData.price - (offeringFormData.price * offeringFormData.discount / 100)) : offeringFormData.price}
                                        readOnly
                                        className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm text-gray-500 cursor-not-allowed"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Short Description (for card)</label>
                                <textarea
                                    name="dsc"
                                    value={offeringFormData.dsc}
                                    onChange={handleOfferingChange}
                                    rows="2"
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Long Description (for details page)</label>
                                <textarea
                                    name="long_dsc"
                                    value={offeringFormData.long_dsc}
                                    onChange={handleOfferingChange}
                                    rows="4"
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleOfferingImageChange}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand focus:border-brand"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${editingOfferingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400`}
                                >
                                    {loading ? (editingOfferingId ? 'Updating...' : 'Adding...') : (editingOfferingId ? 'Update Service/Treatment' : 'Add Service/Treatment')}
                                </button>
                                {editingOfferingId && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Offerings Lists */}
                    <div className="flex flex-col gap-8">
                        {/* Services List */}
                        <div className="bg-white shadow-lg rounded-lg p-8">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold text-gray-800">Existing Services & Treatments</h2>
                                <button 
                                    onClick={fetchOfferings} 
                                    className="p-2 text-gray-500 hover:text-brand transition-colors rounded-full hover:bg-gray-100"
                                    title="Refresh Offerings"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </button>
                            </div>
                            {fetchingOfferings ? (
                                <p className="text-center text-gray-500">Loading services...</p>
                            ) : offerings.filter(o => o.category === 'service').length === 0 ? (
                                <p className="text-center text-gray-500">No services found.</p>
                            ) : (
                                <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                                    {offerings.filter(o => o.category === 'service').map((offering) => (
                                        <div key={offering.id} className="flex flex-col sm:flex-row items-center bg-gray-50 p-4 rounded-lg border border-gray-200 gap-4">
                                            <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden relative">
                                                {offering.img ? (
                                                    <img src={offering.img} alt={offering.title} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                                                )}
                                                <span className="absolute top-0 right-0 bg-brand text-white text-[10px] px-1 uppercase">{offering.category}</span>
                                            </div>
                                            <div className="flex-1 text-center sm:text-left">
                                                <h3 className="font-bold text-gray-800">{offering.title}</h3>
                                                <p className="text-sm text-gray-600 line-clamp-1">{offering.dsc}</p>
                                                <div className="flex gap-2 mt-1 text-xs text-gray-500 justify-center sm:justify-start items-center flex-wrap">
                                                    {offering.price && (
                                                        <>
                                                            {offering.discount > 0 ? (
                                                                <>
                                                                    <span className="font-semibold text-brand">₹{Math.round(offering.price - (offering.price * offering.discount / 100))}</span>
                                                                    <span className="line-through">₹{offering.price}</span>
                                                                    <span className="text-[10px] bg-red-100 text-red-600 px-1 py-0.5 rounded font-bold">{offering.discount}% OFF</span>
                                                                </>
                                                            ) : (
                                                                <span className="font-semibold text-brand">₹{offering.price}</span>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleEditOffering(offering)}
                                                className="text-blue-500 hover:text-blue-700 p-2 transition-colors mr-2"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleOfferingDelete(offering.id)}
                                                className="text-red-500 hover:text-red-700 p-2 transition-colors"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Treatments List */}
                        <div className="bg-white shadow-lg rounded-lg p-8">
                            <h2 className="text-xl font-semibold mb-4 text-gray-800">Existing Treatments</h2>
                            {fetchingOfferings ? (
                                <p className="text-center text-gray-500">Loading treatments...</p>
                            ) : offerings.filter(o => o.category === 'treatment').length === 0 ? (
                                <p className="text-center text-gray-500">No treatments found.</p>
                            ) : (
                                <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                                    {offerings.filter(o => o.category === 'treatment').map((offering) => (
                                        <div key={offering.id} className="flex flex-col sm:flex-row items-center bg-gray-50 p-4 rounded-lg border border-gray-200 gap-4">
                                            <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden relative">
                                                {offering.img ? (
                                                    <img src={getImageUrl(offering.img)} alt={offering.title} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                                                )}
                                                <span className="absolute top-0 right-0 bg-brand text-white text-[10px] px-1 uppercase">{offering.category}</span>
                                            </div>
                                            <div className="flex-1 text-center sm:text-left">
                                                <h3 className="font-bold text-gray-800">{offering.title}</h3>
                                                <p className="text-sm text-gray-600 line-clamp-1">{offering.dsc}</p>
                                                <div className="flex gap-2 mt-1 text-xs text-gray-500 justify-center sm:justify-start items-center flex-wrap">
                                                    {offering.price && (
                                                        <>
                                                            {offering.discount > 0 ? (
                                                                <>
                                                                    <span className="font-semibold text-brand">₹{Math.round(offering.price - (offering.price * offering.discount / 100))}</span>
                                                                    <span className="line-through">₹{offering.price}</span>
                                                                    <span className="text-[10px] bg-red-100 text-red-600 px-1 py-0.5 rounded font-bold">{offering.discount}% OFF</span>
                                                                </>
                                                            ) : (
                                                                <span className="font-semibold text-brand">₹{offering.price}</span>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleEditOffering(offering)}
                                                className="text-blue-500 hover:text-blue-700 p-2 transition-colors mr-2"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleOfferingDelete(offering.id)}
                                                className="text-red-500 hover:text-red-700 p-2 transition-colors"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
export default AdminDashboard;
