/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Leaf, 
  ShoppingBag, 
  HeartHandshake, 
  MessageSquare, 
  PlusCircle, 
  Search, 
  Filter,
  SlidersHorizontal,
  CalendarRange,
  ShoppingCart, 
  Star, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Users,
  Globe,
  MessageCircle,
  X,
  Send,
  Truck,
  CreditCard,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Mock Data for Products
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Mì khoai tây Omachi Hương vị xốt bò hầm",
    description: "Mì gói Omachi khoai tây vị bò hầm có nguồn gốc từ Việt Nam, sản xuất bởi công ty Masan Consumer.",
    originalPrice: 60000,
    salePrice: 30000,
    comboPrice: "50k/2 bịch",
    expiry: "20/04/2026",
    image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviews: [
      { user: "Minh Tuấn", comment: "Mì ngon, date còn xa, giao hàng nhanh!", rating: 5 },
      { user: "Hồng Hạnh", comment: "Giá rẻ bất ngờ, chất lượng vẫn tốt.", rating: 4 }
    ]
  },
  {
    id: 2,
    name: "Bánh ngọt vị socola và sữa",
    description: "Bánh ngọt mềm mịn với lớp nhân socola tan chảy và hương sữa thơm béo.",
    originalPrice: 15000,
    salePrice: 12000,
    comboPrice: "30k/3 bánh, 50k/6 bánh",
    expiry: "10/04/2026",
    image: "https://images.unsplash.com/photo-1578985543217-79f484c179e5?auto=format&fit=crop&q=80&w=800",
    rating: 4.5,
    reviews: [
      { user: "Linh Đan", comment: "Bánh hơi ngọt quá nhưng socola rất đậm vị.", rating: 4 },
      { user: "Quốc Anh", comment: "Mua combo 6 bánh ăn rất hời.", rating: 5 }
    ]
  },
  {
    id: 3,
    name: "Bánh nướng Tipo vị bơ tan 220g",
    description: "Bánh nướng giòn rụm với hương vị bơ đặc trưng, tan ngay trong miệng.",
    originalPrice: 25000,
    salePrice: 15000,
    comboPrice: null,
    expiry: "15/04/2026",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    reviews: [
      { user: "Thanh Thủy", comment: "Bánh giòn, thơm mùi bơ, đóng gói kỹ.", rating: 5 }
    ]
  },
  {
    id: 4,
    name: "Mì Siukay Acecook hương vị Hải sản",
    description: "Mì cay 7 cấp độ hương vị hải sản đậm đà, sợi mì dai ngon.",
    originalPrice: 13000,
    salePrice: 9000,
    comboPrice: "25k/3 gói",
    expiry: "17/04/2026",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviews: [
      { user: "Duy Mạnh", comment: "Cay xé lưỡi đúng chất Siukay, giá quá tốt.", rating: 5 },
      { user: "Yến Nhi", comment: "Ngon tuyệt vời, sẽ ủng hộ tiếp.", rating: 5 }
    ]
  },
  {
    id: 5,
    name: "Bánh gấu chà bông Đài Loan",
    description: "Bánh gấu xinh xắn với lớp vỏ giòn và nhân chà bông mặn ngọt hài hòa.",
    originalPrice: 9000,
    salePrice: 7000,
    comboPrice: "15k/3 bánh",
    expiry: "10/04/2026",
    image: "https://images.unsplash.com/photo-1551443874-32538f72f053?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    reviews: [
      { user: "Bảo Ngọc", comment: "Bánh gấu dễ thương, nhân chà bông nhiều.", rating: 4 }
    ]
  },
  {
    id: 6,
    name: "Nước giải khát Sting dâu",
    description: "Nước tăng lực Sting giúp đập tan cơn khát và bổ sung năng lượng tức thì.",
    originalPrice: 10000,
    salePrice: 8000,
    comboPrice: "40k/lốc 6 lon",
    expiry: "12/04/2026",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800",
    rating: 4.4,
    reviews: [
      { user: "Hoàng Long", comment: "Nước lạnh uống rất đã, date ổn.", rating: 4 }
    ]
  },
  {
    id: 7,
    name: "Bánh Nabati Wafer",
    description: "Bánh xốp phô mai Nabati thơm ngon, giòn tan, giàu dinh dưỡng.",
    originalPrice: 38000,
    salePrice: 25000,
    comboPrice: null,
    expiry: "13/04/2026",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviews: [
      { user: "Kim Chi", comment: "Phô mai béo ngậy, bánh giòn tan.", rating: 5 }
    ]
  },
  {
    id: 8,
    name: "Bánh gạo An vị tự nhiên",
    description: "Bánh gạo nướng An giòn tan, vị ngọt thanh tự nhiên từ gạo mới.",
    originalPrice: 23000,
    salePrice: 16000,
    comboPrice: null,
    expiry: "20/04/2026",
    image: "https://images.unsplash.com/photo-1621447509323-5705b5ff7f3e?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    reviews: [
      { user: "Văn Hậu", comment: "Bánh gạo An luôn là lựa chọn số 1 của mình.", rating: 5 }
    ]
  }
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [activeForm, setActiveForm] = useState<'donate' | 'sell' | 'buy'>('buy');
  const [showReviews, setShowReviews] = useState<number | null>(null);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  
  // Filter States
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [minExpiry, setMinExpiry] = useState<string>("");
  const [maxExpiry, setMaxExpiry] = useState<string>("");

  // Helper to parse DD/MM/YYYY
  const parseDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split('/').map(Number);
    return new Date(year, month - 1, day);
  };
  
  // Seller Form State
  const [sellerData, setSellerData] = useState({
    storeName: "",
    productName: "",
    description: "",
    expiry: "",
    price: "",
    originalPrice: ""
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      id: products.length + 1,
      name: sellerData.productName,
      description: sellerData.description || `Sản phẩm từ ${sellerData.storeName}`,
      originalPrice: parseInt(sellerData.originalPrice) || 50000,
      salePrice: parseInt(sellerData.price) || 25000,
      comboPrice: null,
      expiry: sellerData.expiry || "30/12/2026",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
      rating: 5.0,
      reviews: []
    };
    setProducts([newProduct, ...products]);
    setSellerData({
      storeName: "",
      productName: "",
      description: "",
      expiry: "",
      price: "",
      originalPrice: ""
    });
    alert("Đăng bài thành công! Sản phẩm của bạn đã được hiển thị.");
    // Scroll to products
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // Chat States
  const [showChat, setShowChat] = useState(false);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<Record<string, {sender: string, text: string, time: string}[]>>({
    "Cửa hàng Omachi": [
      { sender: "system", text: "Bạn đang nhắn tin với Cửa hàng Omachi", time: "10:00" },
      { sender: "seller", text: "Chào bạn, mì Omachi bên mình còn hạn đến tháng 6 nhé!", time: "10:01" }
    ],
    "Người quyên góp An": [
      { sender: "system", text: "Bạn đang nhắn tin với Người quyên góp An", time: "09:00" },
      { sender: "seller", text: "Mình có ít bánh mì muốn quyên góp, bạn qua lấy được không?", time: "09:05" }
    ]
  });
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newMessage.trim() || !activeChat) return;
    const msg = { sender: "user", text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatMessages(prev => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), msg]
    }));
    setNewMessage("");
  };

  const startChat = (name: string) => {
    if (!chatMessages[name]) {
      setChatMessages(prev => ({
        ...prev,
        [name]: [{ sender: "system", text: `Bắt đầu cuộc trò chuyện với ${name}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
      }));
    }
    setActiveChat(name);
    setShowChat(true);
  };

  // Checkout States
  const [checkoutProduct, setCheckoutProduct] = useState<typeof INITIAL_PRODUCTS[0] | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<number>(1);
  const [orderQuantity, setOrderQuantity] = useState(1);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           p.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const price = p.salePrice;
      const matchesMinPrice = minPrice === "" || price >= parseInt(minPrice);
      const matchesMaxPrice = maxPrice === "" || price <= parseInt(maxPrice);
      
      const expiryDate = parseDate(p.expiry);
      const matchesMinExpiry = minExpiry === "" || expiryDate >= new Date(minExpiry);
      const matchesMaxExpiry = maxExpiry === "" || expiryDate <= new Date(maxExpiry);

      return matchesSearch && matchesMinPrice && matchesMaxPrice && matchesMinExpiry && matchesMaxExpiry;
    });
  }, [searchTerm, products, minPrice, maxPrice, minExpiry, maxExpiry]);

  const addToCart = (id: number) => {
    setCart([...cart, id]);
  };

  const startCheckout = (product: typeof INITIAL_PRODUCTS[0]) => {
    setCheckoutProduct(product);
    setCheckoutStep(1);
    setOrderQuantity(1);
  };

  const nextStep = () => setCheckoutStep(prev => prev + 1);
  const prevStep = () => setCheckoutStep(prev => prev - 1);
  const closeCheckout = () => setCheckoutProduct(null);

  return (
    <div className="min-h-screen flex flex-col bg-mesh">
      {/* Chat Modal */}
      <AnimatePresence>
        {showChat && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-6 right-6 z-[150] w-full max-w-sm"
          >
            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col h-[500px]">
              {/* Chat Header */}
              <div className="p-5 bg-primary text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                    {activeChat ? activeChat[0] : "R"}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{activeChat || "Tin nhắn ReBite"}</h3>
                    <p className="text-[10px] opacity-80">Đang hoạt động</p>
                  </div>
                </div>
                <button onClick={() => setShowChat(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat List or Messages */}
              {!activeChat ? (
                <div className="flex-grow overflow-y-auto p-4 space-y-2">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Cuộc trò chuyện</h4>
                  {Object.keys(chatMessages).map(name => (
                    <button 
                      key={name}
                      onClick={() => setActiveChat(name)}
                      className="w-full p-4 rounded-2xl hover:bg-slate-50 transition-colors flex items-center gap-4 text-left group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform">
                        {name[0]}
                      </div>
                      <div className="flex-grow overflow-hidden">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-slate-800 text-sm">{name}</span>
                          <span className="text-[10px] text-slate-400">{chatMessages[name][chatMessages[name].length-1].time}</span>
                        </div>
                        <p className="text-xs text-slate-500 truncate">{chatMessages[name][chatMessages[name].length-1].text}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
                    <button 
                      onClick={() => setActiveChat(null)}
                      className="text-xs font-bold text-primary mb-4 flex items-center gap-1 hover:underline"
                    >
                      ← Quay lại danh sách
                    </button>
                    {chatMessages[activeChat].map((msg, i) => (
                      <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'system' ? (
                          <div className="w-full text-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-200 px-3 py-1 rounded-full">{msg.text}</span>
                          </div>
                        ) : (
                          <div className={`max-w-[80%] p-4 rounded-2xl text-sm shadow-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none'}`}>
                            <p className="leading-relaxed">{msg.text}</p>
                            <p className={`text-[10px] mt-2 opacity-60 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>{msg.time}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
                    <input 
                      type="text" 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Nhập tin nhắn..." 
                      className="flex-grow px-4 py-2 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-primary text-sm"
                    />
                    <button type="submit" className="p-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors">
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      {!showChat && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 z-[140] w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform group"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-accent text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
            2
          </span>
        </motion.button>
      )}

      {/* Checkout Modal */}
      <AnimatePresence>
        {checkoutProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Checkout Header */}
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Tiến hành thanh toán</h2>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Bước {checkoutStep} / 4</p>
                </div>
                <button onClick={closeCheckout} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                  <Users className="w-5 h-5 text-slate-500 rotate-45" />
                </button>
              </div>

              {/* Checkout Steps Indicator */}
              <div className="px-6 py-4 bg-white flex justify-between items-center border-b border-slate-50">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${checkoutStep >= step ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                      {step === 4 && checkoutStep === 4 ? <ShieldCheck className="w-4 h-4" /> : step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 mx-2 rounded-full ${checkoutStep > step ? 'bg-primary' : 'bg-slate-100'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Checkout Content */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <AnimatePresence mode="wait">
                  {checkoutStep === 1 && (
                    <motion.div 
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <img src={checkoutProduct.image} alt={checkoutProduct.name} className="w-24 h-24 object-cover rounded-xl shadow-sm" referrerPolicy="no-referrer" />
                        <div className="flex-grow">
                          <h3 className="font-bold text-slate-900">{checkoutProduct.name}</h3>
                          <p className="text-sm text-slate-500 mt-1">Hạn sử dụng: {checkoutProduct.expiry}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-primary font-bold">{checkoutProduct.salePrice.toLocaleString()}đ</span>
                            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-2 py-1">
                              <button onClick={() => setOrderQuantity(q => Math.max(1, q - 1))} className="text-slate-400 hover:text-primary font-bold px-2">-</button>
                              <span className="text-sm font-bold w-4 text-center">{orderQuantity}</span>
                              <button onClick={() => setOrderQuantity(q => q + 1)} className="text-slate-400 hover:text-primary font-bold px-2">+</button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Tạm tính:</span>
                          <span className="font-semibold text-slate-900">{(checkoutProduct.salePrice * orderQuantity).toLocaleString()}đ</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Phí vận chuyển:</span>
                          <span className="font-semibold text-slate-900">15.000đ</span>
                        </div>
                        <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                          <span className="font-bold text-slate-900">Tổng cộng:</span>
                          <span className="text-xl font-extrabold text-primary">{(checkoutProduct.salePrice * orderQuantity + 15000).toLocaleString()}đ</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {checkoutStep === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="font-bold text-slate-900">Thông tin giao hàng</h3>
                      <div className="space-y-3">
                        <input type="text" placeholder="Họ và tên người nhận" className="form-input" defaultValue="Nguyễn Văn A" />
                        <input type="tel" placeholder="Số điện thoại" className="form-input" defaultValue="0901234567" />
                        <textarea placeholder="Địa chỉ chi tiết (Số nhà, tên đường...)" className="form-input" rows={3} defaultValue="123 Đường Lê Lợi, Quận 1, TP.HCM"></textarea>
                      </div>
                      <div className="p-3 bg-blue-50 text-blue-600 text-xs rounded-lg flex gap-2">
                        <Globe className="w-4 h-4 shrink-0" />
                        <span>Giao hàng dự kiến trong 24h để đảm bảo chất lượng thực phẩm.</span>
                      </div>
                    </motion.div>
                  )}

                  {checkoutStep === 3 && (
                    <motion.div 
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="font-bold text-slate-900">Phương thức thanh toán</h3>
                      <div className="space-y-2">
                        <label className="flex items-center gap-3 p-4 border-2 border-primary bg-primary/5 rounded-2xl cursor-pointer">
                          <input type="radio" name="payment" defaultChecked className="accent-primary" />
                          <div className="flex-grow">
                            <p className="font-bold text-slate-900">Thanh toán khi nhận hàng (COD)</p>
                            <p className="text-xs text-slate-500">Thanh toán bằng tiền mặt khi shipper giao tới.</p>
                          </div>
                        </label>
                        <label className="flex items-center gap-3 p-4 border-2 border-slate-100 rounded-2xl cursor-pointer hover:border-primary/30 transition-colors">
                          <input type="radio" name="payment" className="accent-primary" />
                          <div className="flex-grow">
                            <p className="font-bold text-slate-900">Chuyển khoản ngân hàng</p>
                            <p className="text-xs text-slate-500">Quét mã QR để thanh toán nhanh chóng.</p>
                          </div>
                        </label>
                        <label className="flex items-center gap-3 p-4 border-2 border-slate-100 rounded-2xl cursor-pointer hover:border-primary/30 transition-colors opacity-50">
                          <input type="radio" name="payment" disabled className="accent-primary" />
                          <div className="flex-grow">
                            <p className="font-bold text-slate-900">Ví điện tử (Momo/ZaloPay)</p>
                            <p className="text-xs text-slate-500">Đang bảo trì hệ thống.</p>
                          </div>
                        </label>
                      </div>
                    </motion.div>
                  )}

                  {checkoutStep === 4 && (
                    <motion.div 
                      key="step4"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 space-y-4"
                    >
                      <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-extrabold text-slate-900">Đặt hàng thành công!</h3>
                      <p className="text-slate-600">
                        Mã đơn hàng: <span className="font-bold text-primary">#RB-99281</span><br />
                        Cảm ơn bạn đã cùng ReBite chống lãng phí thực phẩm.
                      </p>
                      <div className="bg-slate-50 p-4 rounded-2xl text-sm text-slate-500 italic">
                        "Bạn vừa giúp giảm thiểu 0.5kg rác thải thực phẩm ra môi trường!"
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Checkout Footer */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                {checkoutStep < 4 ? (
                  <>
                    {checkoutStep > 1 && (
                      <button onClick={prevStep} className="btn btn-outline flex-1 py-3">Quay lại</button>
                    )}
                    <button onClick={nextStep} className="btn btn-primary flex-[2] py-3">
                      {checkoutStep === 3 ? "Xác nhận đặt hàng" : "Tiếp tục"}
                    </button>
                  </>
                ) : (
                  <button onClick={closeCheckout} className="btn btn-primary w-full py-3">Về trang chủ</button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-primary tracking-tight">ReBite</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-slate-600 hover:text-primary font-medium transition-colors">Trang chủ</a>
              <a href="#forms" onClick={() => setActiveForm('donate')} className="text-slate-600 hover:text-primary font-medium transition-colors">Quyên góp</a>
              <a href="#products" className="text-slate-600 hover:text-primary font-medium transition-colors">Nhận đồ</a>
              <a href="#footer" className="text-slate-600 hover:text-primary font-medium transition-colors">Liên hệ</a>
              <a href="#forms" onClick={() => setActiveForm('sell')} className="bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold hover:bg-primary hover:text-white transition-all">Đăng bán hàng</a>
            </nav>

            <div className="flex items-center gap-4">
              <button onClick={() => setShowChat(true)} className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
                <MessageCircle className="w-6 h-6 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
              </button>
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-slate-600 cursor-pointer hover:text-primary transition-colors" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </div>
              <button className="md:hidden p-2 text-slate-600">
                <Users className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-40 overflow-hidden">
          {/* Floating Decorative Elements */}
          <div className="absolute top-20 left-[10%] animate-float opacity-20 hidden lg:block">
            <Leaf className="w-16 h-16 text-primary" />
          </div>
          <div className="absolute bottom-20 right-[10%] animate-float-delayed opacity-20 hidden lg:block">
            <ShoppingBag className="w-20 h-20 text-secondary" />
          </div>
          <div className="absolute top-40 right-[15%] animate-float opacity-10 hidden lg:block">
            <HeartHandshake className="w-12 h-12 text-accent" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-6 py-2 mb-8 text-sm font-black tracking-widest text-primary uppercase bg-primary/10 rounded-2xl border border-primary/20"
              >
                Chống lãng phí thực phẩm
              </motion.span>
              <h1 className="text-6xl lg:text-8xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
                REBITE - Biến lãng phí <br />
                <span className="text-gradient">thành giá trị</span>
              </h1>
              <p className="max-w-2xl mx-auto text-xl text-slate-500 mb-12 leading-relaxed">
                Nền tảng kết nối người bán, người mua và người quyên góp thực phẩm cận date. 
                Cùng nhau giảm thiểu rác thải, bảo vệ môi trường và chia sẻ yêu thương.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="#forms" onClick={() => setActiveForm('donate')} className="btn btn-primary text-lg px-8 py-4">
                  <HeartHandshake className="w-5 h-5" /> Quyên góp ngay
                </a>
                <a href="#products" className="btn btn-outline text-lg px-8 py-4">
                  <Search className="w-5 h-5" /> Tìm thực phẩm
                </a>
                <a href="#forms" onClick={() => setActiveForm('sell')} className="btn btn-accent text-lg px-8 py-4">
                  <ShoppingBag className="w-5 h-5" /> Mua bán thực phẩm
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-12 bg-white/50 backdrop-blur-sm border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Thực phẩm cứu được", value: "1,200kg", icon: Leaf, color: "text-primary" },
                { label: "Bữa ăn chia sẻ", value: "850+", icon: Users, color: "text-blue-500" },
                { label: "Cửa hàng đối tác", value: "45", icon: ShoppingBag, color: "text-orange-500" },
                { label: "Người dùng tin tưởng", value: "2,400", icon: HeartHandshake, color: "text-accent" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className={`flex justify-center mb-2 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-black text-slate-900">{stat.value}</div>
                  <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center p-8 rounded-[2.5rem] hover:bg-slate-50 transition-colors group">
                <div className="w-20 h-20 bg-green-100 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <Leaf className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black mb-4">Bảo vệ môi trường</h3>
                <p className="text-slate-500 leading-relaxed">Giảm thiểu lượng thực phẩm bị vứt bỏ, từ đó giảm phát thải khí nhà kính từ bãi rác.</p>
              </div>
              <div className="text-center p-8 rounded-[2.5rem] hover:bg-slate-50 transition-colors group">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <HeartHandshake className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black mb-4">Hỗ trợ cộng đồng</h3>
                <p className="text-slate-500 leading-relaxed">Giúp những người có hoàn cảnh khó khăn tiếp cận thực phẩm chất lượng với chi phí thấp hoặc miễn phí.</p>
              </div>
              <div className="text-center p-8 rounded-[2.5rem] hover:bg-slate-50 transition-colors group">
                <div className="w-20 h-20 bg-yellow-100 text-yellow-600 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black mb-4">Giảm lãng phí</h3>
                <p className="text-slate-500 leading-relaxed">Tận dụng tối đa giá trị của thực phẩm trước khi chúng thực sự hết hạn sử dụng.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Product List Section */}
        <section id="products" className="py-20 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-4">Thực phẩm đang sẵn có</h2>
                <p className="text-slate-500 font-medium">Danh sách các sản phẩm cận date đang được sale mạnh hoặc quyên góp.</p>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm sản phẩm..." 
                    className="form-input pl-12"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`btn ${showFilters ? 'btn-primary' : 'btn-outline'} py-3 px-5 flex items-center gap-2 whitespace-nowrap w-full md:w-auto`}
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  {showFilters ? "Đóng bộ lọc" : "Bộ lọc"}
                </button>
              </div>
            </div>

            {/* Filter Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mb-12"
                >
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <CreditCard className="w-4 h-4" /> Giá tối thiểu (đ)
                      </label>
                      <input 
                        type="number" 
                        placeholder="0" 
                        className="form-input"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <CreditCard className="w-4 h-4" /> Giá tối đa (đ)
                      </label>
                      <input 
                        type="number" 
                        placeholder="1,000,000" 
                        className="form-input"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <CalendarRange className="w-4 h-4" /> Hạn dùng từ ngày
                      </label>
                      <input 
                        type="date" 
                        className="form-input"
                        value={minExpiry}
                        onChange={(e) => setMinExpiry(e.target.value)}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <CalendarRange className="w-4 h-4" /> Hạn dùng đến ngày
                      </label>
                      <input 
                        type="date" 
                        className="form-input"
                        value={maxExpiry}
                        onChange={(e) => setMaxExpiry(e.target.value)}
                      />
                    </div>
                    <div className="lg:col-span-4 flex justify-end gap-3 pt-2">
                      <button 
                        onClick={() => {
                          setMinPrice("");
                          setMaxPrice("");
                          setMinExpiry("");
                          setMaxExpiry("");
                          setSearchTerm("");
                        }}
                        className="text-sm font-bold text-slate-400 hover:text-accent transition-colors"
                      >
                        Xóa tất cả bộ lọc
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {filteredProducts.map((product, i) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card group flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-lg uppercase tracking-wider">
                      HSD: {product.expiry}
                    </div>
                    <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-lg uppercase tracking-wider">
                      Sale -{Math.round((1 - product.salePrice / product.originalPrice) * 100)}%
                    </div>
                  </div>
                  <div className="p-5 flex-grow">
                    <h3 className="font-black text-lg mb-2 line-clamp-1 text-slate-800">{product.name}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
                    
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`} />
                      ))}
                      <span className="text-xs text-slate-400 ml-1">({product.reviews.length})</span>
                      <button 
                        onClick={() => setShowReviews(showReviews === product.id ? null : product.id)}
                        className="text-xs text-primary hover:underline ml-auto font-bold"
                      >
                        {showReviews === product.id ? "Đóng" : "Đánh giá"}
                      </button>
                    </div>

                    <div className="flex flex-col gap-1 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300 line-through text-sm font-bold">{product.originalPrice.toLocaleString()}đ</span>
                        <span className="text-primary font-black text-2xl">{product.salePrice.toLocaleString()}đ</span>
                      </div>
                      {product.comboPrice && (
                        <span className="text-[10px] text-orange-600 font-black bg-orange-100 px-3 py-1 rounded-lg uppercase tracking-wide">
                          Combo: {product.comboPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {showReviews === product.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-slate-50 border-t border-slate-100"
                      >
                        <div className="p-4 space-y-3">
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Đánh giá từ khách hàng</h4>
                          {product.reviews.map((rev, idx) => (
                            <div key={idx} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-black text-slate-700">{rev.user}</span>
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-2 h-2 ${i < rev.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-[11px] text-slate-500 italic">"{rev.comment}"</p>
                            </div>
                          ))}
                          <div className="pt-2">
                            <input 
                              type="text" 
                              placeholder="Chia sẻ cảm nhận của bạn..." 
                              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="p-5 pt-0 flex gap-2">
                    <button 
                      onClick={() => startChat(product.name === "Mì khoai tây Omachi" ? "Cửa hàng Omachi" : "Người bán ReBite")}
                      className="flex-1 btn btn-outline py-2.5 flex items-center justify-center gap-2 text-sm"
                      title="Nhắn tin"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => addToCart(product.id)}
                      className="flex-1 btn btn-outline py-2.5 flex items-center justify-center gap-2 text-sm"
                      title="Thêm vào giỏ"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => startCheckout(product)}
                      className="flex-[2] btn btn-primary py-2.5 flex items-center justify-center gap-2 text-sm"
                    >
                      Mua ngay
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-slate-500 text-lg">Không tìm thấy sản phẩm nào phù hợp.</p>
              </div>
            )}
          </div>
        </section>

        {/* Forms Section */}
        <section id="forms" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Tham gia cùng ReBite</h2>
              <div className="flex justify-center gap-2 p-1 bg-slate-100 rounded-xl inline-flex">
                <button 
                  onClick={() => setActiveForm('buy')}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${activeForm === 'buy' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Người mua
                </button>
                <button 
                  onClick={() => setActiveForm('sell')}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${activeForm === 'sell' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Người bán
                </button>
                <button 
                  onClick={() => setActiveForm('donate')}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${activeForm === 'donate' ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Quyên góp
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeForm === 'buy' && (
                <motion.div 
                  key="buy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-100"
                >
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <ShoppingCart className="text-primary" /> Thông tin thanh toán
                  </h3>
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Họ và tên</label>
                        <input type="text" placeholder="Nguyễn Văn A" className="form-input" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Số điện thoại</label>
                        <input type="tel" placeholder="090xxxxxxx" className="form-input" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Địa chỉ nhận hàng</label>
                      <input type="text" placeholder="Số nhà, tên đường, phường/xã..." className="form-input" required />
                    </div>
                    <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-600">Tích điểm:</span>
                        <span className="font-bold text-primary">+150 điểm</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600">Voucher áp dụng:</span>
                        <span className="text-orange-600 font-semibold">REBITE_GREEN (-10%)</span>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="flex-[3] btn btn-primary">Xác nhận thanh toán</button>
                      <button type="button" onClick={() => startChat("Hỗ trợ ReBite")} className="flex-1 btn btn-outline py-3" title="Nhắn tin hỗ trợ">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {activeForm === 'sell' && (
                <motion.div 
                  key="sell"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-100"
                >
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <PlusCircle className="text-primary" /> Đăng tải sản phẩm mới
                  </h3>
                  <form className="space-y-4" onSubmit={handleAddProduct}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Tên cửa hàng</label>
                        <input 
                          type="text" 
                          placeholder="Tiệm tạp hóa ReBite" 
                          className="form-input" 
                          required 
                          value={sellerData.storeName}
                          onChange={(e) => setSellerData({...sellerData, storeName: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Tên sản phẩm</label>
                        <input 
                          type="text" 
                          placeholder="Ví dụ: Bánh gạo An" 
                          className="form-input" 
                          required 
                          value={sellerData.productName}
                          onChange={(e) => setSellerData({...sellerData, productName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Giá gốc (đ)</label>
                        <input 
                          type="number" 
                          placeholder="50000" 
                          className="form-input" 
                          required 
                          value={sellerData.originalPrice}
                          onChange={(e) => setSellerData({...sellerData, originalPrice: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Giá bán (đ)</label>
                        <input 
                          type="number" 
                          placeholder="25000" 
                          className="form-input" 
                          required 
                          value={sellerData.price}
                          onChange={(e) => setSellerData({...sellerData, price: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Hình ảnh sản phẩm</label>
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl hover:border-primary transition-colors cursor-pointer">
                        <div className="space-y-1 text-center">
                          <PlusCircle className="mx-auto h-12 w-12 text-slate-400" />
                          <div className="flex text-sm text-slate-600">
                            <span className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark">Tải ảnh lên</span>
                            <p className="pl-1">hoặc kéo thả vào đây</p>
                          </div>
                          <p className="text-xs text-slate-500">PNG, JPG, GIF tối đa 10MB</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Mô tả sản phẩm</label>
                      <textarea 
                        rows={3} 
                        placeholder="Mô tả nguồn gốc, tình trạng sản phẩm..." 
                        className="form-input"
                        value={sellerData.description}
                        onChange={(e) => setSellerData({...sellerData, description: e.target.value})}
                      ></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Hạn sử dụng</label>
                      <input 
                        type="date" 
                        className="form-input" 
                        required 
                        value={sellerData.expiry}
                        onChange={(e) => setSellerData({...sellerData, expiry: e.target.value})}
                      />
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button type="submit" className="flex-[3] btn btn-primary">Đăng bài ngay</button>
                      <button type="button" onClick={() => startChat("Hỗ trợ ReBite")} className="flex-1 btn btn-outline py-3" title="Nhắn tin hỗ trợ">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {activeForm === 'donate' && (
                <motion.div 
                  key="donate"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-100"
                >
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <HeartHandshake className="text-primary" /> Gửi thông tin quyên góp
                  </h3>
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Tên người gửi</label>
                        <input type="text" placeholder="Nguyễn Văn A" className="form-input" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Loại thực phẩm</label>
                        <input type="text" placeholder="Ví dụ: Đồ khô, bánh kẹo..." className="form-input" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Hạn sử dụng</label>
                      <input type="date" className="form-input" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Mô tả chi tiết</label>
                      <textarea rows={3} placeholder="Số lượng, tình trạng bao bì..." className="form-input"></textarea>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="flex-[3] btn btn-primary">Gửi yêu cầu quyên góp</button>
                      <button type="button" onClick={() => startChat("Hỗ trợ ReBite")} className="flex-1 btn btn-outline py-3" title="Nhắn tin hỗ trợ">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="footer" className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Leaf className="text-primary w-8 h-8" />
                <span className="text-2xl font-bold tracking-tight">ReBite</span>
              </div>
              <p className="text-slate-400 mb-6">
                Kiến tạo tương lai xanh bằng cách giảm thiểu lãng phí thực phẩm. 
                Mỗi hành động nhỏ của bạn đều góp phần bảo vệ hành tinh.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Khám phá</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-primary transition-colors">Trang chủ</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Sản phẩm</a></li>
                <li><a href="#forms" className="hover:text-primary transition-colors">Quyên góp</a></li>
                <li><a href="#forms" className="hover:text-primary transition-colors">Đăng bán</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Hỗ trợ</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-primary transition-colors">Trung tâm trợ giúp</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Điều khoản dịch vụ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Câu hỏi thường gặp</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Liên hệ</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>+84 123 456 789</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>contact@rebite.vn</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <span>Hỗ trợ trực tuyến 24/7</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
            <p>© 2026 ReBite. All rights reserved. Made with ❤️ for a greener planet.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
