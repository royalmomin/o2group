
import React, { useState, useEffect } from 'react';
import { Product } from '../../types';
import { api } from '../../services/api';
import { Plus, Trash, Edit, Upload, ExternalLink, ShoppingCart } from 'lucide-react';

interface ProductListProps {
    companyId: string;
}

export const ProductList: React.FC<ProductListProps> = ({ companyId }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState<Partial<Product>>({
        productName: '',
        productImageUrl: '',
        flipkartUrl: '',
        amazonUrl: '',
        isActive: true,
        sortOrder: 0
    });

    useEffect(() => {
        loadProducts();
    }, [companyId]);

    const loadProducts = async () => {
        setLoading(true);
        try {
            const data = await api.getProducts(companyId);
            setProducts(data);
        } catch (error) {
            console.error("Failed to load products", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setFormData({ ...product });
        setIsFormOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            await api.deleteProduct(id);
            await loadProducts();
        } catch (error) {
            alert("Failed to delete product");
        }
    };

    const handleAddNew = () => {
        setEditingProduct(null);
        setFormData({
            productName: '',
            productImageUrl: '',
            flipkartUrl: '',
            amazonUrl: '',
            isActive: true,
            isFeatured: false,
            badges: [],
            sortOrder: products.length
        });
        setIsFormOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.productName || !formData.productImageUrl) {
            alert("Name and Image are required");
            return;
        }

        const productData = {
            ...formData,
            companyId
        } as Product;

        try {
            if (editingProduct) {
                await api.updateProduct(editingProduct.id, productData);
            } else {
                await api.createProduct(productData);
            }
            await loadProducts();
            setIsFormOpen(false);
        } catch (error) {
            console.error("Save failed:", error);
            alert("Error saving product: " + (error as Error).message);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, productImageUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Product Showcase</h3>
                <button
                    type="button"
                    onClick={handleAddNew}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 flex items-center text-sm"
                >
                    <Plus size={16} className="mr-1" /> Add Product
                </button>
            </div>

            {loading ? (
                <div className="text-center py-4 text-gray-500">Loading products...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map(product => (
                        <div key={product.id} className="border border-gray-200 rounded-lg p-3 bg-gray-50 flex gap-3 relative group">
                            <div className="w-16 h-16 bg-white rounded border border-gray-200 overflow-hidden shrink-0">
                                <img src={product.productImageUrl} alt={product.productName} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-gray-800 text-sm truncate">{product.productName}</h4>
                                <div className="flex gap-2 mt-1">
                                    {product.flipkartUrl && <span className="text-xs px-1.5 py-0.5 bg-yellow-100 text-yellow-800 rounded">Flipkart</span>}
                                    {product.amazonUrl && <span className="text-xs px-1.5 py-0.5 bg-orange-100 text-orange-800 rounded">Amazon</span>}
                                </div>
                            </div>

                            <div className="absolute top-2 right-2 flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition">
                                <button
                                    type="button"
                                    onClick={() => handleEdit(product)}
                                    className="p-1.5 bg-white border border-gray-200 rounded text-gray-500 hover:text-blue-600 hover:border-blue-300"
                                >
                                    <Edit size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(product.id)}
                                    className="p-1.5 bg-white border border-gray-200 rounded text-gray-500 hover:text-red-600 hover:border-red-300"
                                >
                                    <Trash size={14} />
                                </button>
                            </div>
                        </div>
                    ))}

                    {products.length === 0 && (
                        <div className="col-span-full text-center py-6 text-sm text-gray-400 border border-dashed border-gray-300 rounded-lg">
                            No products added yet.
                        </div>
                    )}
                </div>
            )}

            {/* Product Form Modal (Nested) */}
            {isFormOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 border border-gray-200">
                        <h4 className="font-bold text-lg mb-4">{editingProduct ? 'Edit Product' : 'Add Product'}</h4>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 border rounded-md text-sm"
                                    value={formData.productName}
                                    onChange={e => setFormData({ ...formData, productName: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Product Image</label>
                                <div className="flex items-center space-x-3">
                                    {formData.productImageUrl && (
                                        <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden border border-gray-200">
                                            <img src={formData.productImageUrl} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <label className="flex-1 cursor-pointer">
                                        <div className="flex items-center justify-center px-3 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition border-dashed">
                                            <Upload size={14} className="text-gray-400 mr-2" />
                                            <span className="text-xs text-gray-500">
                                                {formData.productImageUrl ? 'Change...' : 'Upload Image'}
                                            </span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="hidden"
                                            />
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Flipkart URL</label>
                                    <input
                                        type="url"
                                        placeholder="https://"
                                        className="w-full px-3 py-2 border rounded-md text-sm"
                                        value={formData.flipkartUrl}
                                        onChange={e => setFormData({ ...formData, flipkartUrl: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Amazon URL</label>
                                    <input
                                        type="url"
                                        placeholder="https://"
                                        className="w-full px-3 py-2 border rounded-md text-sm"
                                        value={formData.amazonUrl}
                                        onChange={e => setFormData({ ...formData, amazonUrl: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isActive"
                                        checked={formData.isActive}
                                        onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                                    />
                                    <label htmlFor="isActive" className="text-sm text-gray-700">Active</label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isFeatured"
                                        checked={formData.isFeatured}
                                        onChange={e => setFormData({ ...formData, isFeatured: e.target.checked })}
                                    />
                                    <label htmlFor="isFeatured" className="text-sm text-gray-700 font-bold text-yellow-600">Featured</label>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Badges (comma separated)</label>
                                <input
                                    type="text"
                                    placeholder="Premium, Strong Taste, Best Seller"
                                    className="w-full px-3 py-2 border rounded-md text-sm"
                                    value={formData.badges?.join(', ') || ''}
                                    onChange={e => setFormData({ ...formData, badges: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                                />
                            </div>

                        </div>

                        <div className="flex justify-end pt-4 mt-4 border-t gap-2">
                            <button
                                type="button"
                                onClick={() => setIsFormOpen(false)}
                                className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleSave}
                                className="px-3 py-1.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded shadow-sm"
                            >
                                Save Product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
