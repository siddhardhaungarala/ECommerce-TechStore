
import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

const mockTrackingData = {
  'ORD-001': {
    orderNumber: 'ORD-001',
    status: 'delivered',
    estimatedDelivery: '2024-06-15',
    currentLocation: 'Delivered',
    carrier: 'TechExpress',
    trackingNumber: 'TE123456789',
    timeline: [
      { status: 'Order Placed', date: '2024-06-12', time: '10:30 AM', completed: true },
      { status: 'Processing', date: '2024-06-12', time: '2:15 PM', completed: true },
      { status: 'Shipped', date: '2024-06-13', time: '9:00 AM', completed: true },
      { status: 'Out for Delivery', date: '2024-06-15', time: '8:30 AM', completed: true },
      { status: 'Delivered', date: '2024-06-15', time: '11:45 AM', completed: true }
    ],
    items: [
      { name: 'Wireless Headphones', quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' }
    ]
  },
  'ORD-002': {
    orderNumber: 'ORD-002',
    status: 'in_transit',
    estimatedDelivery: '2024-06-17',
    currentLocation: 'Distribution Center - City Hub',
    carrier: 'FastShip',
    trackingNumber: 'FS987654321',
    timeline: [
      { status: 'Order Placed', date: '2024-06-14', time: '3:20 PM', completed: true },
      { status: 'Processing', date: '2024-06-14', time: '5:45 PM', completed: true },
      { status: 'Shipped', date: '2024-06-15', time: '7:30 AM', completed: true },
      { status: 'In Transit', date: '2024-06-16', time: '2:15 PM', completed: true },
      { status: 'Out for Delivery', date: '2024-06-17', time: 'Pending', completed: false }
    ],
    items: [
      { name: 'Smart Watch', quantity: 1, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100&h=100&fit=crop' }
    ]
  }
};

const TrackOrder = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [trackingData, setTrackingData] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      const data = mockTrackingData[orderNumber as keyof typeof mockTrackingData];
      setTrackingData(data || null);
      setIsSearching(false);
    }, 1000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in_transit':
        return <Truck className="h-5 w-5 text-blue-500" />;
      default:
        return <Package className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-500';
      case 'in_transit':
        return 'bg-blue-500';
      default:
        return 'bg-yellow-500';
    }
  };

  return (
    <div className="container mx-auto px-4 py-20">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary via-electric-500 to-neon-500 bg-clip-text text-transparent">
            Track Your Order
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Enter your order number below to get real-time updates on your shipment status and delivery progress.
        </p>
      </div>

      {/* Search Form */}
      <Card className="max-w-md mx-auto mb-12 animate-fade-in">
        <CardHeader>
          <CardTitle className="text-center">Enter Order Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleTrackOrder} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="orderNumber">Order Number</Label>
              <Input
                id="orderNumber"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="e.g., ORD-001"
                required
              />
              <p className="text-xs text-muted-foreground">
                You can find your order number in your confirmation email
              </p>
            </div>
            <Button type="submit" className="w-full" disabled={isSearching}>
              <Search className="h-4 w-4 mr-2" />
              {isSearching ? 'Searching...' : 'Track Order'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Tracking Results */}
      {trackingData && (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  {getStatusIcon(trackingData.status)}
                  Order {trackingData.orderNumber}
                </CardTitle>
                <Badge className={getStatusColor(trackingData.status)}>
                  {trackingData.status === 'delivered' ? 'Delivered' : 
                   trackingData.status === 'in_transit' ? 'In Transit' : 'Processing'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium mb-1">Carrier</h4>
                  <p className="text-muted-foreground">{trackingData.carrier}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Tracking Number</h4>
                  <p className="text-muted-foreground">{trackingData.trackingNumber}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Estimated Delivery</h4>
                  <p className="text-muted-foreground">
                    {new Date(trackingData.estimatedDelivery).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-medium">Current Location:</span>
                <span>{trackingData.currentLocation}</span>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trackingData.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tracking Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Tracking Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trackingData.timeline.map((event: any, index: number) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${
                      event.completed ? 'bg-primary' : 'bg-muted'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium ${
                          event.completed ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {event.status}
                        </h4>
                        <div className="text-sm text-muted-foreground">
                          {event.date} • {event.time}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* No Results */}
      {trackingData === null && orderNumber && !isSearching && (
        <Card className="max-w-md mx-auto text-center animate-fade-in">
          <CardContent className="p-8">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Order Not Found</h3>
            <p className="text-muted-foreground mb-4">
              We couldn't find an order with that number. Please check and try again.
            </p>
            <p className="text-sm text-muted-foreground">
              Try: ORD-001 or ORD-002 for demo purposes
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TrackOrder;
