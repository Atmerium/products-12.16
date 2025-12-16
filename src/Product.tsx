import { useCurrency } from './CurrencyContext';

export interface ProductData {
  name: string;
  description: string;
  price: number;
}

interface ProductProps {
  data: ProductData;
}

export default function Product({ data }: ProductProps) {
  const { format } = useCurrency();

  return (
    <div className="product-card">
      <div>
        <h3>{data.name}</h3>
        <p>{data.description}</p>
      </div>
      <p className="product-price">{format(data.price)}</p>
    </div>
  );
}
