import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface MenuCardProps {
  item: {
    _id: string;
    name: string;
    description: string;
    price: number;
    icon?: string;
  };
}

export function MenuCard({ item }: MenuCardProps) {
  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 bg-gradient-to-br from-white to-amber-50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl text-gray-900">{item.name}</CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              {item.description}
            </CardDescription>
          </div>
          {item.icon && <span className="text-3xl ml-2">{item.icon}</span>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-amber-600">₹{item.price}</span>
          <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors duration-200 text-sm font-medium">
            Add to Cart
          </button>
        </div>
      </CardContent>
    </Card>
  );
}