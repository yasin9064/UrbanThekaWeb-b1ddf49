// Description: Submit contact form
// Endpoint: POST /api/contact
// Request: { name: string, email: string, phone?: string, message: string }
// Response: { success: boolean, message: string }
export const submitContactForm = (data: { name: string; email: string; phone?: string; message: string }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Contact form submitted:', data);
      resolve({ success: true, message: 'Thank you! We\'ll get back to you soon.' });
    }, 800);
  });
};