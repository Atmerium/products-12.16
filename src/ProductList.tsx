import { useState } from 'react';
import type { ProductData } from './Product';
import Product from './Product';
import { useCurrency } from './CurrencyContext';

export default function ProductList() {
  const { format } = useCurrency();
  const [products] = useState<ProductData[]>([
    { name: 'Vezeték nélküli egér', description: 'Ergonomikus kialakítás, hosszú akkumulátoridő.', price: 4500 },
    { name: 'Mechanikus billentyűzet', description: 'RGB világítás, kék switchek.', price: 12000 },
    { name: 'Full HD Monitor', description: '24 colos, IPS panel, 75Hz.', price: 45000 },
    { name: 'USB-C Hub', description: '4 portos, gyors adatátvitel.', price: 8000 },
    { name: 'Webkamera', description: '1080p felbontás, beépített mikrofon.', price: 15000 },
  ]);

  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

  return (
    <div>
      <h2>Terméklista</h2>
      <p>Termékek összértéke: <strong>{format(totalPrice)}</strong></p>
      <div className="product-container">
        {products.map((product, index) => (
          <Product key={index} data={product} />
        ))}
      </div>
    </div>
  );
}
