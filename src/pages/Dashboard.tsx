import { useState, useEffect } from 'react';
import { useSearchParams, Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { 
  User, 
  Package, 
  ShoppingBag, 
  Star, 
  Plus, 
  Edit, 
  Eye,
  Copy,
  Settings
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'purchases';
  
  const { 
    user, 
    isAuthenticated, 
    products, 
    purchases, 
    reviews,
    addProduct, 
    updateProduct,
    addReview 
  } = useAppStore();
  
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: '',
    platform: '',
    region: 'Global',
    stock: '',
    category: '',
    images: ['']
  });

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const userProducts = products.filter(p => p.sellerId === user.id);
  const userPurchases = purchases.filter(p => p.id);
  const userReviews = reviews.filter(r => r.userId === user.id);

  const handleAddProduct = () => {
    if (!newProduct.title || !newProduct.price || !newProduct.platform) {
      toast.error('Please fill in all required fields');
      return;
    }

    addProduct({
      title: newProduct.title,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      currency: 'USD',
      platform: newProduct.platform,
      region: newProduct.region,
      stock: parseInt(newProduct.stock) || 1,
      category: newProduct.category,
      images: newProduct.images.filter(img => img.trim())
    });

    setNewProduct({
      title: '',
      description: '',
      price: '',
      platform: '',
      region: 'Global',
      stock: '',
      category: '',
      images: ['']
    });
    
    setIsAddProductOpen(false);
    toast.success('Product added successfully!');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user.username}!
          </p>
        </div>

        <Tabs value={activeTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="purchases" className="flex items-center">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Purchases
            </TabsTrigger>
            {user.isSeller && (
              <TabsTrigger value="products" className="flex items-center">
                <Package className="w-4 h-4 mr-2" />
                My Products
              </TabsTrigger>
            )}
            <TabsTrigger value="reviews" className="flex items-center">
              <Star className="w-4 h-4 mr-2" />
              Reviews
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Purchases Tab */}
          <TabsContent value="purchases" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Purchases</CardTitle>
                <CardDescription>
                  View and manage your digital game keys
                </CardDescription>
              </CardHeader>
              <CardContent>
                {userPurchases.length > 0 ? (
                  <div className="space-y-4">
                    {userPurchases.map((purchase) => (
                      <div key={purchase.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{purchase.productTitle}</h3>
                          <Badge variant={purchase.status === 'completed' ? 'default' : 'secondary'}>
                            {purchase.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Product Key:</p>
                            <div className="flex items-center space-x-2">
                              <code className="bg-muted px-2 py-1 rounded text-xs">
                                {purchase.key}
                              </code>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => copyToClipboard(purchase.key)}
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Price:</p>
                            <p className="font-medium">${purchase.price} {purchase.currency}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Purchase Date:</p>
                            <p>{new Date(purchase.purchaseDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No purchases yet</h3>
                    <p className="text-muted-foreground">
                      Start shopping to see your game keys here!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab (Sellers only) */}
          {user.isSeller && (
            <TabsContent value="products" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Your Products</CardTitle>
                      <CardDescription>
                        Manage your digital product listings
                      </CardDescription>
                    </div>
                    <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="w-4 h-4 mr-2" />
                          Add Product
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Add New Product</DialogTitle>
                          <DialogDescription>
                            Create a new digital product listing
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="title">Product Title *</Label>
                              <Input
                                id="title"
                                placeholder="e.g., Cyberpunk 2077"
                                value={newProduct.title}
                                onChange={(e) => setNewProduct(prev => ({ ...prev, title: e.target.value }))}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="price">Price (USD) *</Label>
                              <Input
                                id="price"
                                type="number"
                                step="0.01"
                                placeholder="29.99"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                              />
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                              id="description"
                              placeholder="Describe your product..."
                              value={newProduct.description}
                              onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                            />
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="platform">Platform *</Label>
                              <Select 
                                value={newProduct.platform} 
                                onValueChange={(value) => setNewProduct(prev => ({ ...prev, platform: value }))}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select platform" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Steam">Steam</SelectItem>
                                  <SelectItem value="Epic Games">Epic Games</SelectItem>
                                  <SelectItem value="Origin">Origin</SelectItem>
                                  <SelectItem value="Uplay">Uplay</SelectItem>
                                  <SelectItem value="GOG">GOG</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="region">Region</Label>
                              <Select 
                                value={newProduct.region} 
                                onValueChange={(value) => setNewProduct(prev => ({ ...prev, region: value }))}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Global">Global</SelectItem>
                                  <SelectItem value="EU">Europe</SelectItem>
                                  <SelectItem value="US">United States</SelectItem>
                                  <SelectItem value="RU">Russia</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="stock">Stock</Label>
                              <Input
                                id="stock"
                                type="number"
                                placeholder="10"
                                value={newProduct.stock}
                                onChange={(e) => setNewProduct(prev => ({ ...prev, stock: e.target.value }))}
                              />
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Input
                              id="category"
                              placeholder="e.g., RPG, Action, Strategy"
                              value={newProduct.category}
                              onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="image">Image URL</Label>
                            <Input
                              id="image"
                              placeholder="/images/ProductImage.jpg"
                              value={newProduct.images[0]}
                              onChange={(e) => setNewProduct(prev => ({ 
                                ...prev, 
                                images: [e.target.value, ...prev.images.slice(1)]
                              }))}
                            />
                          </div>
                          
                          <Button onClick={handleAddProduct} className="w-full">
                            Add Product
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  {userProducts.length > 0 ? (
                    <div className="space-y-4">
                      {userProducts.map((product) => (
                        <div key={product.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{product.title}</h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                {product.description}
                              </p>
                              <div className="flex items-center space-x-4 text-sm">
                                <span className="font-medium text-green-600">
                                  ${product.price} {product.currency}
                                </span>
                                <Badge variant="outline">{product.platform}</Badge>
                                <span className="text-muted-foreground">
                                  Stock: {product.stock}
                                </span>
                                <div className="flex items-center">
                                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                                  <span>{product.rating} ({product.reviewCount})</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Eye className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No products yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Start selling by adding your first product!
                      </p>
                      <Button onClick={() => setIsAddProductOpen(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Product
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Reviews</CardTitle>
                <CardDescription>
                  Reviews you've left for products
                </CardDescription>
              </CardHeader>
              <CardContent>
                {userReviews.length > 0 ? (
                  <div className="space-y-4">
                    {userReviews.map((review) => {
                      const product = products.find(p => p.id === review.productId);
                      return (
                        <div key={review.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold">{product?.title}</h3>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {review.comment}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No reviews yet</h3>
                    <p className="text-muted-foreground">
                      Purchase and review products to see them here!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
                <CardDescription>
                  Manage your account preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      value={user.username}
                      disabled
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={user.email}
                      disabled
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about yourself..."
                      value={user.bio || ''}
                      disabled
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge variant={user.isSeller ? 'default' : 'secondary'}>
                      {user.isSeller ? 'Seller Account' : 'Buyer Account'}
                    </Badge>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Account created: {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}