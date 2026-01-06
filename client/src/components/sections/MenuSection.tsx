import { useState, useEffect } from 'react';
import { getMenuItems, getMenuCategories } from '@/api/menu';
import { MenuCard } from '@/components/MenuCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  icon?: string;
}

export function MenuSection() {
  const [categories, setCategories] = useState<string[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const categoriesResponse = await getMenuCategories();
        const firstCategory = categoriesResponse.categories[0];
        setCategories(categoriesResponse.categories);
        setSelectedCategory(firstCategory);

        const itemsResponse = await getMenuItems(firstCategory);
        setItems(itemsResponse.items);
      } catch (error) {
        console.error('Error loading menu:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCategoryChange = async (category: string) => {
    try {
      setSelectedCategory(category);
      setIsLoading(true);
      const response = await getMenuItems(category);
      setItems(response.items);
    } catch (error) {
      console.error('Error loading menu items:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="menu-section" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-gray-600 text-lg">
            Affordable, delicious food for everyone
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => handleCategoryChange(category)}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className={`rounded-full px-6 py-2 transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'border-amber-600 text-amber-600 hover:bg-amber-50'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}