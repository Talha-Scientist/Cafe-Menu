

import {
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';

export default function MenuCard({ number, name, price, details = "No details yet", onPress }) {

  return (

    <Pressable onPress={onPress}>

      <View style={styles.card}>

        <View style={styles.numberBox}>
          <Text style={styles.number}>#{number}</Text>
        </View>

        <View style={styles.info}>

          <Text style={styles.name}>
            {name}
          </Text>

          <Text style={styles.details}>
            {details}
          </Text>

          <Text style={styles.price}>
            Rs. {price}
          </Text>

        </View>

        <View style={styles.addButton}>
          <Text style={styles.addText}>+</Text>
        </View>

      </View>

    </Pressable>

  );
}

const styles = StyleSheet.create({

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0E5D8',
    elevation: 3
  },

  numberBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FCE8D5',
    justifyContent: 'center',
    alignItems: 'center'
  },

  number: {
    color: '#A85D27',
    fontSize: 15,
    fontWeight: 'bold'
  },

  info: {
    flex: 1,
    marginLeft: 14
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#39251B'
  },

  details: {
    fontSize: 12,
    color: '#927E70',
    marginTop: 4
  },

  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#B96E32',
    marginTop: 7
  },

  addButton: {
    width: 35,
    height: 35,
    backgroundColor: '#563A2C',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },

  addText: {
    fontSize: 24,
    color: 'white',
    marginTop: -2
  }

});