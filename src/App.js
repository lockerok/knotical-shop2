import React, { useState } from 'react';
import { Heart, MessageCircle, Phone, Mail, Instagram, ShoppingBag, X, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const App = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  // Mock products data
  const products = [
    {
      id: 1,
      name: "Уютный свитер",
      price: 3990,
      image: "https://placehold.co/400x500/8B7355/FFFFFF?text=Свитер",
      description: "Теплый и комфортный свитер ручной вязки из натуральной шерсти. Идеально подходит для прохладных дней.",
      colors: ['бежевый', 'серый', 'бордовый'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 2,
      name: "Вязаная шапка",
      price: 1990,
      image: "https://placehold.co/400x500/6C5B7B/FFFFFF?text=Шапка",
      description: "Стильная шапка с узором, выполненная из мягкой пряжи. Защитит от холода и станет модным аксессуаром.",
      colors: ['черный', 'белый', 'синий'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: 3,
      name: "Носки-башмачки",
      price: 1490,
      image: "https://placehold.co/400x500/4A3F5D/FFFFFF?text=Носки",
      description: "Удобные носки-башмачки с высокой стопой, идеальные для дома и отдыха.",
      colors: ['коричневый', 'бежевый', 'серый'],
      sizes: ['S', 'M', 'L']
    },
    {
      id: 4,
      name: "Плед из альпаки",
      price: 5490,
      image: "https://placehold.co/400x500/7D8B69/FFFFFF?text=Плед",
      description: "Невероятно мягкий и теплый плед из шерсти альпаки. Идеален для холодных вечеров.",
      colors: ['кремовый', 'серый', 'шоколадный'],
      sizes: ['120x180', '150x200']
    }
  ];

  // Mock reviews data
  const reviews = [
    {
      id: 1,
      name: "Анна",
      rating: 5,
      comment: "Отличное качество! Свитер очень теплый и красивый. Вяжут с душой!",
      avatar: "https://placehold.co/60x60/8B7355/FFFFFF?text=А"
    },
    {
      id: 2,
      name: "Михаил",
      rating: 5,
      comment: "Покупал шапку, очень довольен. Материал приятный к телу, не вызывает аллергии.",
      avatar: "https://placehold.co/60x60/6C5B7B/FFFFFF?text=М"
    },
    {
      id: 3,
      name: "Екатерина",
      rating: 4,
      comment: "Красивые носки, очень удобные. Качество на высоте. Рекомендую!",
      avatar: "https://placehold.co/60x60/4A3F5D/FFFFFF?text=Е"
    },
    {
      id: 4,
      name: "Ольга",
      rating: 5,
      comment: "Заказывала плед - просто невероятно мягкий и теплый. Быстрая доставка, вежливое общение.",
      avatar: "https://placehold.co/60x60/7D8B69/FFFFFF?text=О"
    }
  ];

  const handleBuyClick = () => {
    if (selectedColor && selectedSize) {
      alert(`Заказ оформлен: ${selectedProduct.name}, цвет: ${selectedColor}, размер: ${selectedSize}`);
      setSelectedProduct(null);
      setSelectedColor('');
      setSelectedSize('');
    } else {
      alert("Пожалуйста, выберите цвет и размер");
    }
  };

  const nextReview = () => {
    setCurrentReviewIndex((prevIndex) => 
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevReview = () => {
    setCurrentReviewIndex((prevIndex) => 
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                {/* Логотип - замените на ваш */}
                <svg viewBox="0 0 200 200" className="w-12 h-12 text-blue-600">
                  <path d="M100,20 C130,20 160,50 160,80 C160,110 130,140 100,140 C70,140 40,110 40,80 C40,50 70,20 100,20 Z" fill="currentColor" />
                  <path d="M100,40 C120,40 140,60 140,80 C140,100 120,120 100,120 C80,120 60,100 60,80 C60,60 80,40 100,40 Z" fill="white" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Вязаные радости</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition">О нас</a>
              <a href="#products" className="text-gray-600 hover:text-blue-600 transition">Товары</a>
              <a href="#reviews" className="text-gray-600 hover:text-blue-600 transition">Отзывы</a>
              <a href="#contacts" className="text-gray-600 hover:text-blue-600 transition">Контакты</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Уникальные вязаные вещи ручной работы</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Мы создаем теплые и уютные вещи с любовью и заботой. Каждое изделие уникально и сделано вручную из натуральных материалов.
          </p>
          <a href="#products" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Смотреть коллекцию
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Наши товары</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-blue-600 font-bold text-lg mb-4">{product.price.toLocaleString('ru-RU')} руб.</p>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Подробнее
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button 
                onClick={() => {
                  setSelectedProduct(null);
                  setSelectedColor('');
                  setSelectedSize('');
                }}
                className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-md z-10"
              >
                <X size={24} />
              </button>
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedProduct.name}</h3>
                  <p className="text-blue-600 font-bold text-xl mb-4">{selectedProduct.price.toLocaleString('ru-RU')} руб.</p>
                  <p className="text-gray-600 mb-6">{selectedProduct.description}</p>
                  
                  {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-2">Цвет:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`px-4 py-2 rounded-full border ${
                              selectedColor === color 
                                ? 'bg-blue-100 border-blue-600 text-blue-800' 
                                : 'border-gray-300 text-gray-700 hover:border-blue-400'
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-2">Размер:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-4 py-2 rounded-full border ${
                              selectedSize === size 
                                ? 'bg-blue-100 border-blue-600 text-blue-800' 
                                : 'border-gray-300 text-gray-700 hover:border-blue-400'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <button 
                    onClick={handleBuyClick}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center"
                  >
                    <ShoppingBag size={20} className="mr-2" />
                    Купить сейчас
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <section id="reviews" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Отзывы покупателей</h2>
          
          <div className="relative bg-white rounded-xl shadow-md p-8">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                {[...Array(reviews[currentReviewIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 text-lg italic">"{reviews[currentReviewIndex].comment}"</p>
            </div>
            <div className="flex items-center justify-center">
              <img 
                src={reviews[currentReviewIndex].avatar} 
                alt={reviews[currentReviewIndex].name}
                className="w-16 h-16 rounded-full mr-4"
              />
              <div>
                <h4 className="font-semibold text-gray-800">{reviews[currentReviewIndex].name}</h4>
              </div>
            </div>
            
            <div className="flex justify-center mt-8 space-x-4">
              <button onClick={prevReview} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextReview} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About & Contacts Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">О нас</h2>
              <p className="text-gray-600 mb-4">
                Мы - небольшая мастерская, которая создает уютные вязаные вещи ручной работы. 
                Каждое изделие мы делаем с любовью и вниманием к деталям, используя только 
                качественные натуральные материалы.
              </p>
              <p className="text-gray-600">
                Наша миссия - дарить тепло и комфорт через наши изделия, создавая уникальные 
                вещи, которые будут радовать вас долгие годы.
              </p>
            </div>
            
            <div id="contacts">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Контакты</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone size={20} className="text-blue-600 mr-3" />
                  <span className="text-gray-600">+7 (999) 123-45-67</span>
                </div>
                <div className="flex items-center">
                  <Mail size={20} className="text-blue-600 mr-3" />
                  <span className="text-gray-600">knit@example.com</span>
                </div>
                <div className="pt-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Мы в соцсетях:</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 transition">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 transition">
                      <Telegram size={20} />
                    </a>
                    <a href="#" className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 transition">
                      <WhatsApp size={20} />
                    </a>
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Наши магазины на маркетплейсах:</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <a href="#" className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-center">OZON</a>
                    <a href="#" className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-center">Wildberries</a>
                    <a href="#" className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-center">Яндекс Маркет</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p>© 2023 Вязаные радости. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;