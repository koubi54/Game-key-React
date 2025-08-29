import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Star, 
  ShoppingCart, 
  ArrowLeft, 
  Shield, 
  Truck, 
  RefreshCw,
  User
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { 
    products, 
    reviews, 
    addToCart, 
    addReview, 
    isAuthenticated, 
    user,
    purchases 
  } = useAppStore();
  
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const product = products.find(p => p.id === id);
  const productReviews = reviews.filter(r => r.productId === id);
  const hasPurchased = purchases.some(p => p.productId === id);
  const hasReviewed = reviews.some(r => r.productId === id && r.userId === user?.id);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }
    addToCart(product);
    toast.success('Added to cart!');
  };

  const handleSubmitReview = async () => {
    if (!isAuthenticated || !user) {
      toast.error('Please login to leave a review');
      return;
    }

    if (!hasPurchased) {
      toast.error('You can only review products you have purchased');
      return;
    }

    if (hasReviewed) {
      toast.error('You have already reviewed this product');
      return;
    }

    if (!reviewComment.trim()) {
      toast.error('Please write a review comment');
      return;
    }

    setIsSubmittingReview(true);
    
    try {
      addReview(product.id, reviewRating, reviewComment.trim());
      setReviewComment('');
      setReviewRating(5);
      toast.success('Review submitted successfully!');
    } catch (error) {
      toast.error('Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to store
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Product Card */}
            <Card>
              <CardContent className="p-0">
                <div className="aspect-video relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800'}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 space-y-2">
                    <Badge variant="secondary" className="bg-black/70 text-white">
                      {product.platform}
                    </Badge>
                    <Badge variant="outline" className="bg-white/90">
                      {product.region}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
                      <p className="text-muted-foreground">by {product.sellerName}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-600 mb-1">
                        ${product.price}
                      </div>
                      <p className="text-sm text-muted-foreground">{product.currency}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-medium">{product.rating}</span>
                      <span className="text-muted-foreground ml-1">
                        ({product.reviewCount} reviews)
                      </span>
                    </div>
                    <Badge variant="outline">
                      {product.stock} in stock
                    </Badge>
                    <Badge variant="secondary">
                      {product.category}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Trust Badges */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <p className="text-sm font-medium">Secure</p>
                      <p className="text-xs text-muted-foreground">Protected transaction</p>
                    </div>
                    <div className="text-center">
                      <Truck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm font-medium">Instant</p>
                      <p className="text-xs text-muted-foreground">Immediate delivery</p>
                    </div>
                    <div className="text-center">
                      <RefreshCw className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm font-medium">Support</p>
                      <p className="text-xs text-muted-foreground">30-day guarantee</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Reviews ({productReviews.length})
                </CardTitle>
                <CardDescription>
                  See what other customers are saying
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Add Review Form */}
                {isAuthenticated && hasPurchased && !hasReviewed && (
                  <div className="border rounded-lg p-4 bg-muted/50">
                    <h3 className="font-medium mb-4">Write a Review</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Rating</label>
                        <Select 
                          value={reviewRating.toString()} 
                          onValueChange={(value) => setReviewRating(parseInt(value))}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[5, 4, 3, 2, 1].map(rating => (
                              <SelectItem key={rating} value={rating.toString()}>
                                <div className="flex items-center">
                                  {[...Array(rating)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                  ))}
                                  <span className="ml-2">{rating} star{rating !== 1 ? 's' : ''}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Review</label>
                        <Textarea
                          placeholder="Share your experience with this product..."
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          rows={3}
                        />
                      </div>
                      <Button 
                        onClick={handleSubmitReview}
                        disabled={isSubmittingReview}
                        size="sm"
                      >
                        {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Reviews List */}
                {productReviews.length > 0 ? (
                  <div className="space-y-4">
                    {productReviews.map((review) => (
                      <div key={review.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                              <User className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{review.username}</p>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < review.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Star className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">No reviews yet</p>
                    <p className="text-sm text-muted-foreground">
                      Be the first to review this product!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Purchase Card */}
            <Card>
              <CardHeader>
                <CardTitle>Purchase</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    ${product.price}
                  </div>
                  <p className="text-sm text-muted-foreground">{product.currency}</p>
                </div>
                
                <Separator />
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Platform:</span>
                    <span className="font-medium">{product.platform}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Region:</span>
                    <span className="font-medium">{product.region}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stock:</span>
                    <span className="font-medium">{product.stock} available</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span className="font-medium text-green-600">Instant</span>
                  </div>
                </div>
                
                <Separator />
                
                <Button 
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="w-full"
                  size="lg"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  Secure checkout • Instant delivery • 30-day support
                </p>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle>Seller Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium">{product.sellerName}</p>
                    <p className="text-sm text-muted-foreground">Verified Seller</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Products:</span>
                    <span className="font-medium">
                      {products.filter(p => p.sellerId === product.sellerId).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Member since:</span>
                    <span className="font-medium">
                      {new Date(product.createdAt).getFullYear()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}