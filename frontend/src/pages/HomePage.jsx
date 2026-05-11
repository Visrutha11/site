import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch products
        const productsRes = await axios.get('/api/products?limit=8');
        setProducts(productsRes.data.products || []);

        // Fetch classes
        const classesRes = await axios.get('/api/classes');
        setClasses(classesRes.data.classes || []);

        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCategoryLabel = (category) => {
    const labels = {
      aari_materials: 'Aari Materials',
      brooch_materials: 'Brooch Making',
      paper_flowers: 'Paper Flowers',
      mehendi_materials: 'Mehendi Materials',
      baking_tools: 'Baking Tools',
      masala_products: 'Masala Products',
      home_care: 'Home Care',
    };
    return labels[category] || category;
  };

  const getClassCategoryLabel = (category) => {
    const labels = {
      aari_work: 'Aari Work',
      mixology: 'Mixology',
      baking: 'Baking',
      craft_workshops: 'Craft Workshops',
    };
    return labels[category] || category;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header/Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <h1 className="text-5xl font-bold mb-4">
          Handmade Products & Training
        </h1>
        <p className="text-xl mb-8 opacity-90">
          Discover authentic handmade crafts and learn from expert instructors
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Shop Now
          </button>
          <button className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
            Explore Classes
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
          <p className="text-gray-600 mb-8">Browse our collection of handmade items</p>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No products available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-4 border border-gray-200"
                >
                  {/* Product Image Placeholder */}
                  <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Product Image</span>
                  </div>

                  {/* Product Details */}
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
                      {getCategoryLabel(product.category)}
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{product.discountPrice || product.price}
                    </span>
                    {product.discountPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ₹{product.price}
                      </span>
                    )}
                  </div>

                  {/* Stock Status */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      {product.stock > 0 ? (
                        <span className="text-green-600 font-semibold">In Stock ({product.stock})</span>
                      ) : (
                        <span className="text-red-600 font-semibold">Out of Stock</span>
                      )}
                    </p>
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Classes */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-2">Popular Classes</h2>
          <p className="text-gray-600 mb-8">Learn from expert instructors</p>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading classes...</p>
            </div>
          ) : classes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No classes available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classes.map((classItem) => (
                <div
                  key={classItem._id}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-200"
                >
                  {/* Class Image Placeholder */}
                  <div className="w-full h-40 bg-gradient-to-br from-purple-200 to-indigo-200 flex items-center justify-center">
                    <span className="text-purple-600 text-sm font-semibold">Class Image</span>
                  </div>

                  {/* Class Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">
                      {classItem.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-3">
                      {classItem.description}
                    </p>

                    {/* Category & Level */}
                    <div className="flex gap-2 mb-3">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                        {getClassCategoryLabel(classItem.category)}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                        {classItem.skillLevel || 'Beginner'}
                      </span>
                    </div>

                    {/* Duration & Price */}
                    <div className="mb-4 space-y-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Duration:</span> {classItem.duration?.value} {classItem.duration?.unit}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Schedule:</span> {classItem.schedule?.daysOfWeek?.join(', ')}
                      </p>
                    </div>

                    {/* Syllabus Preview */}
                    {classItem.syllabus && classItem.syllabus.length > 0 && (
                      <div className="mb-4 p-3 bg-gray-50 rounded">
                        <p className="text-xs font-semibold text-gray-700 mb-2">Syllabus Preview:</p>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {classItem.syllabus.slice(0, 3).map((week, idx) => (
                            <li key={idx}>• Week {week.week}: {week.topic}</li>
                          ))}
                          {classItem.syllabus.length > 3 && (
                            <li className="text-indigo-600 font-semibold">+ {classItem.syllabus.length - 3} more weeks</li>
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Pricing */}
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold text-gray-900">
                        ₹{classItem.discountPrice || classItem.price}
                      </span>
                      {classItem.discountPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{classItem.price}
                        </span>
                      )}
                    </div>

                    {/* Enrollment Info */}
                    <div className="mb-4 text-sm text-gray-600">
                      <p>
                        <span className="font-semibold">{classItem.enrolledStudents?.length || 0}</span> / {classItem.maxStudents} enrolled
                      </p>
                    </div>

                    {/* Action Button */}
                    <button className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition">
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Aari Materials', icon: '🧵' },
              { name: 'Brooch Making', icon: '💍' },
              { name: 'Paper Flowers', icon: '🌸' },
              { name: 'Mehendi', icon: '🎨' },
              { name: 'Baking Tools', icon: '🍰' },
              { name: 'Masala Products', icon: '🌶️' },
              { name: 'Home Care', icon: '🧹' },
            ].map((category, idx) => (
              <div
                key={idx}
                className="p-6 text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg hover:shadow-lg transition cursor-pointer border border-gray-200"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
