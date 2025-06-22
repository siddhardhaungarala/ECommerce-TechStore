
import { Link } from 'react-router-dom';

export const EcommerceFooter = () => {
  return (
    <footer className="bg-card/30 backdrop-blur-sm border-t border-border/50 py-12 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary via-electric-500 to-neon-500 bg-clip-text text-transparent mb-4">
              TechStore
            </div>
            <p className="text-muted-foreground">
              Your one-stop destination for cutting-edge technology products and innovative solutions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-primary">Shop</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link to="/products?category=electronics" className="hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=computers" className="hover:text-primary transition-colors">Computers</Link></li>
              <li><Link to="/products?category=accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-electric-500">Support</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/track-order" className="hover:text-primary transition-colors">Track Order</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-neon-500">Account</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/profile" className="hover:text-primary transition-colors">My Profile</Link></li>
              <li><Link to="/orders" className="hover:text-primary transition-colors">My Orders</Link></li>
              <li><Link to="/cart" className="hover:text-primary transition-colors">Shopping Cart</Link></li>
              <li><Link to="/solutions" className="hover:text-primary transition-colors">Solutions</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 TechStore. All rights reserved. Built with innovation and passion.
          </p>
        </div>
      </div>
    </footer>
  );
};
