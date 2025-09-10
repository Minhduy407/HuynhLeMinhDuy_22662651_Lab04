import { Image } from 'expo-image';
import { useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { View , Text,TouchableOpacity} from 'react-native';
import { TextInput } from 'react-native-gesture-handler';

export default function HomeScreen() {
  // const [quantity, setQuantity] = useState(0);
  // const [inputValue, setInputValue] = useState('');
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handlePress = (value : string) => {
    setExpression(expression + value);
  }

  const handleClear = () => {
    setExpression('');
    setResult('');
  }

  const handleEqual = () => {
    try{
      const evalResult = eval (expression);
      setResult(evalResult.toString());
    }catch (error) {
      setResult("Lỗi");
    }
  }  
  

  // const handleOperation = (operation: string) => {
  //   let newQuantity = quantity;
  //   let inputNumber = parseInt(inputValue as unknown as string) || 0;
  //   switch (operation) {
  //     case '+':
  //       newQuantity += inputNumber;
  //       break;
  //     case '-':
  //       newQuantity -= inputNumber;
  //       break;
  //     case '*':
  //       newQuantity *= inputNumber;
  //       break;
  //     case '/':
  //       if (inputNumber !== 0) {
  //         newQuantity = Math.floor(newQuantity / inputNumber);
  //       }
  //       break;
  //   }
  //   setQuantity(newQuantity);
  //   setInputValue(''); 
  // }

  return(
    <View style={styles.container}>
        <Text style={styles.quantity}>{expression}</Text>
        <Text style={styles.quantity}>{result !== '' ? `= ${result}` : ''}</Text>
        <View style={{flexDirection: 'row', marginTop: 20}}>
          <TouchableOpacity onPress={() => handlePress('1')}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>1</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("2")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>2</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("3")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>3</Text>
    </TouchableOpacity>
        </View>
        <View style={{flexDirection: 'row', marginTop: 20}}>
          <TouchableOpacity onPress={() => handlePress("4")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>4</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("5")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>5</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("6")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>6</Text>
    </TouchableOpacity>
        </View>
        <View style={{flexDirection: 'row', marginTop: 20}}>
          <TouchableOpacity onPress={() => handlePress("7")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>7</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("8")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>8</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("9")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>9</Text>
    </TouchableOpacity>
        </View>
        <View style={{flexDirection: 'row', marginTop: 20}}>
          <TouchableOpacity onPress={handleClear}
              style={[styles.orderButton, {marginRight: 8, width: 80, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>C</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={() => handlePress("0")}
              style={[styles.orderButton, {marginRight: 8, width: 40, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>0</Text>
    </TouchableOpacity>
          <TouchableOpacity onPress={handleEqual}
              style={[styles.orderButton, {marginRight: 8, width: 80, height: 40, justifyContent: 'center'}]} 
            >
              <Text style={styles.orderButtonText}>=</Text>
    </TouchableOpacity>
        </View>
        <View style={{flexDirection: 'row', marginTop: 20}}>
          <TouchableOpacity style={styles.orderButton} onPress={() => handlePress('+')}>
            <Text style={styles.orderButtonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.orderButton} onPress={() => handlePress('-')}>
            <Text style={styles.orderButtonText}>-</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.orderButton} onPress={() => handlePress('*')}>
            <Text style={styles.orderButtonText}>*</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.orderButton} onPress={() => handlePress('/')}>
            <Text style={styles.orderButtonText}>/</Text>
          </TouchableOpacity>
        </View>
    </View>
    
  )
}



// export default function HomeScreen() {
//   const [quantity, setQuantity] = useState(1);
//   const handleDecrease = () => setQuantity(quantity - 1);
//   const handleIncrease = () => setQuantity(quantity + 1);
//   return (
//     <View style={{backgroundColor: 'white', flex: 1, height: '100%', width: '100%'}}>
//       <View style={{flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#ccc'}}>
//         <View style={styles.bookContainer}>
//         <Image
//           source={require('../../assets/images/book.png') }
//           style={styles.bookImage}
//           ></Image>
//       </View>
//       <View style={styles.info}>
//         <Text style={styles.productTitle}>Nguyên hàm tích phân và ứng dụng</Text>
//         <Text style={styles.productTitle}>Cung cấp bởi Tiki Trading</Text>
//         <Text style={styles.discountedPrice}>141.800 đ</Text>
//         <Text style={styles.originalPrice}>141.800 đ</Text>
//         <View style={styles.quantityControl}>
//             <TouchableOpacity style={styles.quantityButton} onPress={handleDecrease}>
//               <Text style={styles.buttonText}>-</Text>
//             </TouchableOpacity>
//             <Text style={styles.quantity}>{quantity}</Text>
//             <TouchableOpacity style={styles.quantityButton} onPress={handleIncrease}>
//               <Text style={styles.buttonText}>+</Text>
//             </TouchableOpacity>
            
//         </View>
//       </View>
//       </View>
    
//       <View style={styles.couponContainer}>
//         <TextInput style={styles.couponInput} placeholder="Mã giảm giá" />
//         <TouchableOpacity style={styles.applyButton}>
//           <Text style={styles.applyText}>Áp dụng</Text>
//         </TouchableOpacity>
//       </View>

   
//       <View style={styles.totalContainer}>
//         <Text style={styles.totalLabel}>Tạm tính</Text>
//         <Text style={styles.totalAmount}>141.800 đ</Text>
//       </View>

//       <View style={styles.totalContainer}>
//         <Text style={styles.totalLabelBold}>Thành tiền</Text>
//         <Text style={styles.totalAmountBold}>141.800 đ</Text>
//       </View>

//       <TouchableOpacity style={styles.orderButton}>
//         <Text style={styles.orderButtonText}>TIẾN HÀNH ĐẶT HÀNG</Text>
//       </TouchableOpacity>
//     </View>
//   )
// }

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  bookContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  bookImage: {
    width: 100,
    height: 130,
    marginRight: 12,
    borderRadius: 4,
  },
  info: {
    flex: 4,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  supplier: {
    color: '#555',
    marginBottom: 4,
  },
  discountedPrice: {
    color: 'red',
fontSize: 18,
    fontWeight: 'bold',
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#888',
    marginBottom: 8,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  buttonText: {
    fontSize: 18,
  },
  quantity: {
    marginHorizontal: 12,
    fontSize: 16,
  },
  couponContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  couponInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
  },
  applyButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    marginLeft: 8,
    borderRadius: 4,
  },
  applyText: {
    color: '#fff',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  totalLabel: {
    color: '#555',
  },
  totalAmount: {
    color: '#e53935',
    fontWeight: 'bold',
  },
  totalLabelBold: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  totalAmountBold: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  orderButton: {
    backgroundColor: 'blue',
    padding: 14,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 16,
  },
  orderButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

