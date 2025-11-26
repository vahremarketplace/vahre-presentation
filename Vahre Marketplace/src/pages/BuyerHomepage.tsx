import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Search, 
  MapPin, 
  Star, 
  TrendingUp, 
  Award, 
  Hash,
  Filter,
  LogOut,
  X
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import vahreLogoImg from "@/assets/vendor-logo.png";

interface VendorProfile {
  id: string;
  user_id: string;
  business_name: string;
  service_description: string;
  profile_photo_url: string | null;
  country: string;
  city: string | null;
  is_featured: boolean;
  is_verified: boolean;
  rating: number;
  total_reviews: number;
  total_bookings: number;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface Hashtag {
  id: string;
  name: string;
  usage_count: number;
}

const BuyerHomepage = () => {
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const [vendors, setVendors] = useState<VendorProfile[]>([]);
  const [featuredVendors, setFeaturedVendors] = useState<VendorProfile[]>([]);
  const [popularVendors, setPopularVendors] = useState<VendorProfile[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [trendingHashtags, setTrendingHashtags] = useState<Hashtag[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchVendors();
  }, [searchQuery, selectedCountry, selectedCity, selectedCategories]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      
      // Fetch categories
      const { data: categoriesData } = await supabase
        .from("service_categories")
        .select("*")
        .eq("is_active", true)
        .order("name");
      setCategories(categoriesData || []);

      // Fetch featured vendors
      const { data: featuredData } = await supabase
        .from("vendor_profiles")
        .select("*")
        .eq("is_verified", true)
        .eq("is_featured", true)
        .limit(6);
      setFeaturedVendors(featuredData || []);

      // Fetch popular vendors (by bookings)
      const { data: popularData } = await supabase
        .from("vendor_profiles")
        .select("*")
        .eq("is_verified", true)
        .order("total_bookings", { ascending: false })
        .limit(6);
      setPopularVendors(popularData || []);

      // Fetch trending hashtags
      const { data: hashtagsData } = await supabase
        .from("hashtags")
        .select("*")
        .order("usage_count", { ascending: false })
        .limit(10);
      setTrendingHashtags(hashtagsData || []);

      // Fetch available countries and cities
      const { data: locationsData } = await supabase
        .from("vendor_profiles")
        .select("country, city")
        .eq("is_verified", true);
      
      if (locationsData) {
        const uniqueCountries = Array.from(new Set(locationsData.map(l => l.country).filter(Boolean)));
        const uniqueCities = Array.from(new Set(locationsData.map(l => l.city).filter(Boolean)));
        setCountries(uniqueCountries);
        setCities(uniqueCities);
      }

    } catch (error) {
      console.error("Error fetching initial data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchVendors = async () => {
    try {
      let query = supabase
        .from("vendor_profiles")
        .select("*")
        .eq("is_verified", true);

      if (selectedCountry && selectedCountry !== "all") {
        query = query.eq("country", selectedCountry);
      }

      if (selectedCity && selectedCity !== "all") {
        query = query.eq("city", selectedCity);
      }

      if (searchQuery) {
        query = query.or(`business_name.ilike.%${searchQuery}%,service_description.ilike.%${searchQuery}%`);
      }

      const { data } = await query.order("created_at", { ascending: false });
      
      // Filter by categories if selected
      let filteredData = data || [];
      if (selectedCategories.length > 0) {
        const { data: vendorCategories } = await supabase
          .from("vendor_service_categories")
          .select("vendor_id, category_id")
          .in("category_id", selectedCategories);
        
        const vendorIds = vendorCategories?.map(vc => vc.vendor_id) || [];
        filteredData = filteredData.filter(v => vendorIds.includes(v.user_id));
      }

      setVendors(filteredData);
    } catch (error) {
      console.error("Error fetching vendors:", error);
    }
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCountry("all");
    setSelectedCity("all");
    setSelectedCategories([]);
  };

  const VendorCard = ({ vendor }: { vendor: VendorProfile }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group">
      <div className="aspect-video bg-gradient-to-br from-vahre-indigo/20 to-vahre-blue/20 relative overflow-hidden">
        {vendor.profile_photo_url ? (
          <img 
            src={vendor.profile_photo_url} 
            alt={vendor.business_name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-vahre-indigo text-4xl font-display">
            {vendor.business_name.charAt(0)}
          </div>
        )}
        {vendor.is_featured && (
          <Badge className="absolute top-3 right-3 bg-vahre-blue text-white">
            <Award className="w-3 h-3 mr-1" />
            Featured
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-vahre-blue transition-colors">
          {vendor.business_name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 font-body">
          {vendor.service_description}
        </p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-vahre-blue">
            <MapPin className="w-4 h-4" />
            <span className="font-body">{vendor.city || vendor.country}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-body font-medium">{vendor.rating.toFixed(1)}</span>
            <span className="text-muted-foreground font-body">({vendor.total_reviews})</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border sticky top-0 z-10 shadow-soft">
          <div className="container px-4 md:px-8 py-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        </header>
        <main className="container px-4 md:px-8 py-8">
          <div className="space-y-8">
            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-64 w-full" />
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 shadow-soft">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <img src={vahreLogoImg} alt="Vahre" className="h-8 w-auto" />
            <Button variant="ghost" onClick={signOut} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Search and Filters Section */}
      <section className="bg-gradient-to-b from-vahre-indigo/5 to-background border-b border-border">
        <div className="container px-4 md:px-8 py-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-center mb-8">
            Discover Exceptional Vendors
          </h1>
          
          {/* Search Bar */}
          <div className="max-w-3xl mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for vendors, services, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg font-body"
              />
            </div>
          </div>

          {/* Filters Toggle */}
          <div className="flex justify-center mb-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <Filter className="w-4 h-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="max-w-5xl mx-auto bg-card rounded-xl p-6 shadow-soft space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
              {/* Location Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-body font-medium mb-2 block">Country</label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Countries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Countries</SelectItem>
                      {countries.map(country => (
                        <SelectItem key={country} value={country}>{country}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-body font-medium mb-2 block">City</label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Cities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cities</SelectItem>
                      {cities.map(city => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Category Pills */}
              <div>
                <label className="text-sm font-body font-medium mb-3 block">Service Categories</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <Badge
                      key={category.id}
                      variant={selectedCategories.includes(category.id) ? "default" : "outline"}
                      className="cursor-pointer hover:bg-vahre-blue hover:text-white transition-colors px-4 py-2 text-sm font-body"
                      onClick={() => toggleCategory(category.id)}
                    >
                      {category.name}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(searchQuery || selectedCountry !== "all" || selectedCity !== "all" || selectedCategories.length > 0) && (
                <div className="flex justify-center">
                  <Button variant="ghost" onClick={clearFilters} className="gap-2">
                    <X className="w-4 h-4" />
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <main className="container px-4 md:px-8 py-12 space-y-16">
        {/* Featured Vendors Section */}
        {featuredVendors.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-vahre-blue" />
              <h2 className="font-display text-3xl font-bold">Featured Vendors</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVendors.map(vendor => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </section>
        )}

        {/* Popular Vendors Section */}
        {popularVendors.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-vahre-blue" />
              <h2 className="font-display text-3xl font-bold">Popular Vendors</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularVendors.map(vendor => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </section>
        )}

        {/* Trending Hashtags */}
        {trendingHashtags.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Hash className="w-6 h-6 text-vahre-blue" />
              <h2 className="font-display text-3xl font-bold">Trending Hashtags</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {trendingHashtags.map(hashtag => (
                <Badge
                  key={hashtag.id}
                  variant="outline"
                  className="cursor-pointer hover:bg-vahre-blue hover:text-white hover:border-vahre-blue transition-colors px-4 py-2 text-base font-body"
                >
                  #{hashtag.name}
                  <span className="ml-2 text-xs opacity-70">({hashtag.usage_count})</span>
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* Top Categories */}
        {categories.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Star className="w-6 h-6 text-vahre-blue" />
              <h2 className="font-display text-3xl font-bold">Top Categories</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.map(category => (
                <Card
                  key={category.id}
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:border-vahre-blue"
                  onClick={() => toggleCategory(category.id)}
                >
                  <CardContent className="p-6 text-center">
                    <h3 className="font-display font-semibold text-lg">{category.name}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* All Vendors / Search Results */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-6 h-6 text-vahre-blue" />
            <h2 className="font-display text-3xl font-bold">
              {searchQuery || selectedCategories.length > 0 || selectedCountry !== "all" || selectedCity !== "all"
                ? "Search Results"
                : "All Vendors"}
            </h2>
            <span className="text-muted-foreground font-body">({vendors.length})</span>
          </div>
          {vendors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map(vendor => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground font-body text-lg">
                No vendors found. Try adjusting your filters.
              </p>
            </Card>
          )}
        </section>
      </main>
    </div>
  );
};

export default BuyerHomepage;
