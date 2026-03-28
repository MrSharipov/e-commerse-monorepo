import { auth } from '@clerk/nextjs/server';

const TestPage = async () => {
  const { getToken } = await auth();
  const token = await getToken();
  const productResponse = await fetch('http://localhost:8000/test', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const testProductData = await productResponse.json();
  console.log('Test data from Product Service:', testProductData);

  const orderResponse = await fetch('http://localhost:8001/test', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const testOrderData = await orderResponse.json();
  console.log('Test data from Order Service:', testOrderData);

  const paymentResponse = await fetch('http://localhost:8002/test', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const testPaymentData = await paymentResponse.json();
  console.log('Test data from Payment Service:', testPaymentData);
  return (
    <div>
      <h1>Test Page</h1>
      <p>This is a test page for the client application.</p>
    </div>
  );
};

export default TestPage;
