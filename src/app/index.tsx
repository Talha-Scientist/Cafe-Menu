import { useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';

import MenuCard from '../components/MenuCard';

export default function HomeScreen() {

  // Menu items
  const menuItems = [
    {
      id: '1',
      name: 'Zinger Burger',
      price: 250,
      details: 'Crispy chicken burger'
    },
    {
      id: '2',
      name: 'Chicken Sandwich',
      price: 150,
      details: 'Fresh chicken sandwich'
    },
    {
      id: '3',
      name: 'French Fries',
      price: 100
    },
    {
      id: '4',
      name: 'Pizza Slice',
      price: 200,
      details: 'Cheese pizza slice'
    },
    {
      id: '5',
      name: 'Cold Coffee',
      price: 120
    }
  ];

  // State variables
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);

  // Add item to order
  const handleAdd = (item) => {
    setCount(prev => prev + 1);
    setTotal(prev => prev + item.price);
    setSelectedItems(prev => [...prev, item]);
  };

  // Clear order
  const handleClear = () => {
    setCount(0);
    setTotal(0);
    setSelectedItems([]);
  };

  return (

    <SafeAreaView style={styles.container}>

      {/* Cafe Header */}
      <View style={styles.header}>

        <Text style={styles.smallTitle}>
          WELCOME TO
        </Text>

        <Text style={styles.heading}>
          CAMPUS BITES
        </Text>

        <Text style={styles.tagline}>
          Good Food. Good Mood.
        </Text>

        <View style={styles.headerBottom}>
          <Text style={styles.headerText}>
            FRESH • TASTY • AFFORDABLE
          </Text>
        </View>

      </View>

      {/* Menu Section */}
      <View style={styles.menuHeader}>

        <View>
          <Text style={styles.menuTitle}>
            Our Menu
          </Text>

          <Text style={styles.subtitle}>
            Choose your favourite food
          </Text>
        </View>

        <View style={styles.itemBadge}>
          <Text style={styles.itemBadgeText}>
            {menuItems.length} ITEMS
          </Text>
        </View>

      </View>

      <FlatList

        data={menuItems}

        keyExtractor={(item) => item.id}

        contentContainerStyle={styles.listContent}

        renderItem={({ item }) => (

          <MenuCard
            number={item.id}
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item)}
          />

        )}

        ListEmptyComponent={() => (
          <Text style={styles.empty}>
            No items found
          </Text>
        )}

        ListFooterComponent={

          <View style={styles.order}>

            <Text style={styles.orderHeading}>
              Your Order
            </Text>

            <Text style={styles.orderSubtitle}>
              Your selected delicious items
            </Text>

            {selectedItems.length === 0 ? (

              <Text style={styles.noOrder}>
                No items selected yet!
              </Text>

            ) : (

              selectedItems.map((item, index) => (

                <View key={index} style={styles.selectedRow}>

                  <Text style={styles.selectedName}>
                    #{index + 1}  {item.name}
                  </Text>

                  <Text style={styles.selectedPrice}>
                    Rs. {item.price}
                  </Text>

                </View>

              ))

            )}

            <View style={styles.line} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                Total Items
              </Text>

              <Text style={styles.totalValue}>
                {count}
              </Text>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.grandTotalLabel}>
                Total Bill
              </Text>

              <Text style={styles.grandTotal}>
                Rs. {total}
              </Text>
            </View>

            <Pressable
              style={styles.clearButton}
              onPress={handleClear}
            >

              <Text style={styles.clearButtonText}>
                Clear Order
              </Text>

            </Pressable>

          </View>

        }

      />

      {/* Bottom Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          MADE WITH LOVE ❤️ CAMPUS BITES
        </Text>
      </View>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F2EA'
  },

  // Header
  header: {
    backgroundColor: '#39251B',
    padding: 25,
    paddingTop: 35,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28
  },

  smallTitle: {
    color: '#D9AE82',
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: 'bold'
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
    letterSpacing: 2
  },

  tagline: {
    fontSize: 15,
    color: '#E9D4C0',
    marginTop: 5
  },

  headerBottom: {
    marginTop: 22,
    borderTopWidth: 1,
    borderTopColor: '#705445',
    paddingTop: 12
  },

  headerText: {
    color: '#D9AE82',
    fontSize: 11,
    letterSpacing: 2
  },

  // Menu heading
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 24,
    marginBottom: 8
  },

  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#39251B'
  },

  subtitle: {
    fontSize: 13,
    color: '#927E70',
    marginTop: 4
  },

  itemBadge: {
    backgroundColor: '#F0DDCA',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 20
  },

  itemBadgeText: {
    color: '#8C542C',
    fontSize: 11,
    fontWeight: 'bold'
  },

  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 15
  },

  empty: {
    textAlign: 'center',
    fontSize: 17,
    color: '#927E70',
    marginTop: 35
  },

  // Order section
  order: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginTop: 18,
    marginBottom: 12,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#EADCCB',
    elevation: 4
  },

  orderHeading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#39251B'
  },

  orderSubtitle: {
    fontSize: 12,
    color: '#927E70',
    marginTop: 4,
    marginBottom: 15
  },

  noOrder: {
    color: '#A18E80',
    fontSize: 14,
    paddingVertical: 12
  },

  selectedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1E9E0'
  },

  selectedName: {
    fontSize: 14,
    color: '#563A2C',
    fontWeight: '500',
    flex: 1
  },

  selectedPrice: {
    fontSize: 14,
    color: '#B96E32',
    fontWeight: 'bold'
  },

  line: {
    height: 1,
    backgroundColor: '#DCC8B4',
    marginVertical: 15
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },

  totalLabel: {
    fontSize: 15,
    color: '#806B5D'
  },

  totalValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#39251B'
  },

  grandTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#39251B'
  },

  grandTotal: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#B96E32'
  },

  clearButton: {
    backgroundColor: '#563A2C',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12
  },

  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold'
  },

  // Footer
  footer: {
    backgroundColor: '#39251B',
    padding: 13,
    alignItems: 'center'
  },

  footerText: {
    color: '#D9AE82',
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: 'bold'
  }

});
