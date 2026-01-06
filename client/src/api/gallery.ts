// Description: Get gallery images
// Endpoint: GET /api/gallery
// Request: {}
// Response: { images: Array<{ _id: string, url: string, title: string, category: string }> }
export const getGalleryImages = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        images: [
          { _id: '1', url: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=500&fit=crop', title: 'Cafe Interior', category: 'ambiance' },
          { _id: '2', url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=500&fit=crop', title: 'Coffee Setup', category: 'ambiance' },
          { _id: '3', url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&h=500&fit=crop', title: 'Biryani Dish', category: 'food' },
          { _id: '4', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop', title: 'Chai & Snacks', category: 'food' },
          { _id: '5', url: 'https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=500&h=500&fit=crop', title: 'Seating Area', category: 'ambiance' },
          { _id: '6', url: 'https://images.unsplash.com/photo-1504674900967-a8f32de4a645?w=500&h=500&fit=crop', title: 'Beverage Selection', category: 'food' },
          { _id: '7', url: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=500&fit=crop', title: 'Cozy Corner', category: 'ambiance' },
          { _id: '8', url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=500&fit=crop', title: 'Main Counter', category: 'ambiance' },
        ]
      });
    }, 400);
  });
};