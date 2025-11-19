import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import type Product from '~/models/product';

export function Detail() {
  const [product, setProduct] = useState<Product>()
  useEffect(() => {
    setProduct({
      id: 1,
      name: 'Teclado',
      price: 298.99
    })
  }, [])
  return (
    <div className='row'>
      <div className="col-lg-4"></div>
      <div className="col-lg-4">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Nome</th>
              <th>Preço</th>
            </tr>
          </thead>
          <tbody>
            {
                <tr>
                  <td>{product?.id}</td>
                  <td>{product?.name}</td>
                  <td>{product?.price}</td>
                </tr>
            }
          </tbody>
        </Table>
      </div>
      <div className="col-lg-4"></div>
    </div>
  );
}


