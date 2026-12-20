import Button from '@/components/Button';
import illusPlant from 'assets/images/about/illus_plant.svg';
import { useEffect } from 'react';
import { Link } from 'react-router';

export default function ProductDetailError() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = '無法顯示這項商品';

    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <main className="container text-center py-8 py-lg-13">
      <img src={illusPlant} alt="" width="48" height="48" className="mb-2 mb-lg-3" />
      <h1 className="fs-5 fs-lg-4 text-neutral-700 mb-2">無法顯示這項商品</h1>
      <p className="text-neutral-600 mb-6">
        商品可能已下架，或暫時無法載入。
        <br />
        請稍後再試，或逛逛其他商品。
      </p>
      <Button as={Link} to="/products" variant="filled-primary" shape="pill" size="lg">
        返回商品列表
      </Button>
    </main>
  );
}
