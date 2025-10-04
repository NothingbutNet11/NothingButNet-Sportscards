import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Search, Star, Trash2, User } from "lucide-react";
import { motion } from "framer-motion";

export default function SportsCardWebsite() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "" });

  const cards = [
    { id: 1, sport: "Basketball", player: "LeBron James", year: 2019, price: 1200, image: "https://images.unsplash.com/photo-1606813909028-5e6b3e418f2d" },
    { id: 2, sport: "Basketball", player: "Stephen Curry", year: 2020, price: 950, image: "https://images.unsplash.com/photo-1598122928733-b6e3e3a85e5b" },
    { id: 3, sport: "Hockey", player: "Connor McDavid", year: 2021, price: 800, image: "https://images.unsplash.com/photo-1546519638-68e109498ffc" },
    { id: 4, sport: "Hockey", player: "Sidney Crosby", year: 2018, price: 700, image: "https://images.unsplash.com/photo-1602526219047-95e0b6f178f6" },
  ];

  const filteredCards = cards.filter(card =>
    card.player.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.sport.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (card) => {
    setCart([...cart, card]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handleAuth = (e) => {
    e.preventDefault();
    if (authMode === "login") {
      if (form.email && form.password) {
        setUser({ email: form.email });
        setForm({ email: "", password: "" });
      }
    } else {
      setUser({ email: form.email });
      setForm({ email: "", password: "" });
    }
  };

  const logout = () => setUser(null);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-gray-900 text-white py-6 shadow-md">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold tracking-wide">Nothing But Net! Sportscards</h1>
            <p className="text-yellow-400 text-sm mt-1">Where Passion Meets Collecting</p>
          </div>
          <nav className="flex gap-6 text-lg items-center">
            <a href="#basketball" className="hover:text-yellow-400">Basketball</a>
            <a href="#hockey" className="hover:text-yellow-400">Hockey</a>
            <a href="#blog" className="hover:text-yellow-400">Blog</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-yellow-400 font-semibold">{user.email}</span>
                <Button onClick={logout} className="bg-yellow-500 text-black hover:bg-yellow-400">Logout</Button>
              </div>
            ) : (
              <a href="#auth" className="flex items-center gap-1 hover:text-yellow-400"><User className="w-5 h-5" /> Login</a>
            )}
            <Button className="bg-yellow-500 text-black hover:bg-yellow-400">
              <ShoppingCart className="w-5 h-5 mr-2" /> Cart ({cart.length})
            </Button>
          </nav>
        </div>
      </header>

      <section className="py-12 text-center bg-gradient-to-r from-yellow-300 to-orange-400 text-white">
        <h2 className="text-4xl font-bold mb-3">Premium Basketball & Hockey Cards</h2>
        <p className="text-lg mb-6">Discover rare collectibles and legendary players from past and present.</p>
        <div className="flex justify-center items-center gap-3">
          <input
            type="text"
            placeholder="Search by player or sport..."
            className="px-4 py-2 rounded-lg text-gray-800 w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button className="bg-gray-900 hover:bg-gray-800"><Search className="w-5 h-5 mr-2" />Search</Button>
        </div>
      </section>

      {!user && (
        <section id="auth" className="bg-white py-12 text-center px-6">
          <h2 className="text-3xl font-bold mb-4">{authMode === "login" ? "Login" : "Create an Account"}</h2>
          <form onSubmit={handleAuth} className="max-w-md mx-auto flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              required
              className="border rounded-lg p-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              required
              className="border rounded-lg p-2"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <Button type="submit" className="bg-yellow-500 text-black hover:bg-yellow-400">
              {authMode === "login" ? "Login" : "Register"}
            </Button>
            <p className="text-gray-600 text-sm">
              {authMode === "login" ? (
                <>Don't have an account? <button type="button" onClick={() => setAuthMode("register")} className="text-yellow-500">Register</button></>
              ) : (
                <>Already have an account? <button type="button" onClick={() => setAuthMode("login")} className="text-yellow-500">Login</button></>
              )}
            </p>
          </form>
        </section>
      )}

      <section className="container mx-auto px-6 py-12 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredCards.map(card => (
          <motion.div key={card.id} whileHover={{ scale: 1.05 }}>
            <Card className="shadow-lg hover:shadow-xl transition rounded-2xl overflow-hidden">
              <img src={card.image} alt={card.player} className="w-full h-48 object-cover" />
              <CardContent className="p-4">
                <h3 className="text-xl font-semibold">{card.player}</h3>
                <p className="text-gray-600">{card.sport} | {card.year}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-lg font-bold text-yellow-500">${card.price}</span>
                  <Button className="bg-yellow-500 text-black hover:bg-yellow-400" onClick={() => addToCart(card)}>
                    <ShoppingCart className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {cart.length > 0 && (
        <section className="bg-white py-12 px-6">
          <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>
          <div className="max-w-3xl mx-auto bg-gray-100 p-6 rounded-xl shadow-md">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b py-3">
                <p>{item.player} ({item.sport})</p>
                <div className="flex items-center gap-3">
                  <span className="font-bold">${item.price}</span>
                  <Button variant="destructive" size="sm" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
            <div className="text-right mt-4 font-semibold text-xl">Total: ${total}</div>
            <Button className="w-full mt-4 bg-yellow-500 text-black hover:bg-yellow-400 py-3 text-lg font-bold">
              Proceed to Checkout
            </Button>
          </div>
        </section>
      )}

      <section id="blog" className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Collector's Corner</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Stay updated on the latest trends, rare finds, and investment tips in the world of basketball and hockey card collecting.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-md p-5">
            <h3 className="text-xl font-semibold mb-2">Top 5 Rising Stars in the NBA Card Market</h3>
            <p className="text-gray-600">A look at young talents whose cards are rapidly gaining collector value.</p>
          </Card>
          <Card className="shadow-md p-5">
            <h3 className="text-xl font-semibold mb-2">Hockey Legends: Cards that Define Eras</h3>
            <p className="text-gray-600">Explore the timeless cards of Wayne Gretzky, Crosby, and McDavid.</p>
          </Card>
          <Card className="shadow-md p-5">
            <h3 className="text-xl font-semibold mb-2">Investment Tips for New Collectors</h3>
            <p className="text-gray-600">How to start building a valuable and authentic sports card portfolio.</p>
          </Card>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>&copy; {new Date().
