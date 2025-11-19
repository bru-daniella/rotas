import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import type Product from '~/models/product';
export function Grid() {

  const [products, setProducts] = useState<Product[]>()

  useEffect(() => {
      setProducts([
    {
        id: 67,
        name: "Bolsa",
        price: 59.9
    },
    {
        id: 70,
        name: "Havaina",
        price: 79.9
    },
    {
        id: 72,
        name: "Mouse",
        price: 59.99
    },
    {
        id: 73,
        name: "Carteira",
        price: 39.99
    },
    {
        id: 74,
        name: "Teclado",
        price: 298.99
    },
    {
        id: 75,
        name: "Cinto",
        price: 15.9
    },
    {
        id: 76,
        name: "Sapato",
        price: 90.0
    },
    {
        id: 79,
        name: "Mochila",
        price: 300.0
    },
    {
        id: 80,
        name: "Chinelo",
        price: 89.0
    },
    {
        id: 84,
        name: "Luva",
        price: 2.0
    }
])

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
              products?.map(({ id, name, price }) => (
                <tr>
                  <td>{id}</td>
                  <td>{name}</td>
                  <td>{price}</td>
                  <td>
                    <a className='btn btn-success' href={'/products/details'}>Detalhes</a>
                  </td>
                </tr>
              )
              )
            }
          </tbody>
        </Table>
      </div>
      <div className="col-lg-4"></div>
    </div>
  );
}


