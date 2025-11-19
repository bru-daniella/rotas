import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Product from "./models/product";

export default function Index() {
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

  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
      }}
    >
      <View style={styles.container}>
        <Text style={{ fontSize: 30 }}>Produtos</Text>
        <View style={styles.tableHead}>
          <View style={styles.tableHeadCell}>
            <Text style={styles.tableHeadCellContent}>#</Text>
          </View>
          <View style={styles.tableHeadCell}>
            <Text style={styles.tableHeadCellContent}>Nome</Text>
          </View>
          <View style={styles.tableHeadCell}>
            <Text style={styles.tableHeadCellContent}>Preço</Text>
          </View>
          <View style={styles.tableHeadCell}>
          </View>
        </View>
        {
          products?.map(({ id, name, price }) => (
            <View key={id} style={styles.row}>
              <View style={styles.cell}>
                <Text>{id}</Text>
              </View>
              <View style={styles.cell}>
                <Text>{name}</Text>
              </View>
              <View style={styles.cell}>
                <Text>{price}</Text>
              </View>
              <View style={styles.detailCell}>
                <Button title="📝" onPress={() => router.navigate({ pathname: `/products/detail` })} />
              </View>
            </View>
          )
          )
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: '50%',
    padding: 20
  },
  row: {
    flex: 1,
    alignSelf: 'stretch',
    flexDirection: 'row'
  },
  tableHead: {
    flex: 1,
    alignSelf: 'stretch',
    flexDirection: 'row',
    backgroundColor: '#000',
    color: '#FFF',
  },
  tableHeadCell: {
    flex: 1,
    alignSelf: 'stretch',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    padding: 10,
  },
  cell: {
    flex: 1,
    alignSelf: 'stretch',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    padding: 10
  },
  detailCell: {
    flex: 1,
    alignSelf: 'stretch',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    padding: 5
  },
  tableHeadCellContent: {
    color: '#FFF'
  }
})
