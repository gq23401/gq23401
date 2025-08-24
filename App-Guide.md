 # Delivery Fee Calculator

This repository contains the code for a delivery fee calculator that takes into account various factors such as cart value, number of items, delivery distance, and rush hour charges. The code is written in TypeScript, strapped with Vite + React and uses a combination of functions and callbacks to calculate and display the delivery fee.

## Installation

To install the dependencies for this project, run the following command in your terminal:

```
npm install
```
## Testing

To run the test cases for this app, run the following command in your terminal:

```
npm run test
```

## Usage

To use the delivery fee calculator, you can import the `renderCalculatedFee` function from the `src/utils/delivery-funtion` file. Here's an example of how you can use these functions in your code:

```typescript
import { renderCalculatedFee } from './index';
/** **************************************************************************************
 * renderCalculatedFee(cartValue, numberOfItems, deliveryDistance, callbackFunction);
 * This function handles the display of the calculated delivery fee
 * And executes a callback function, that carries the calculated fee value up to the root 
******************************************************************************************/
// 
renderCalculatedFee(250, 10, 1500, (fee) => {
  console.log(`Delivery fee: ${fee}`);
});
```

## Delivery fee function breakdown 

### `calculateDeliveryFee` Function

The `calculateDeliveryFee` function takes three parameters:

* `cartValue`: The total value of the items in the cart.
* `numberOfItems`: The number of items in the cart.
* `deliveryDistance`: The distance in meters between the store and the delivery address.

* Note: The time of order is recorded automatically leveraging the inbuilt javascript Date object.

The function first checks if the delivery is free or not required based on the following conditions:

* If the cart value is greater than or equal to €200, the delivery is free.
* If the cart value is less than or equal to €0, the delivery is not required.

If the delivery is not free or not required, the function proceeds to calculate the delivery fee based on the following factors:

* **Base delivery fee:** The base delivery fee is €2 for the first 1000 meters. If the delivery distance is less than 1000 meters, the base fee is €1. This is an additional factor considered by me.

* **Additional distance fee:** An additional fee of €1 is charged for every 500 meters beyond the first kilometer.

<!-- 
The additional distance fee is calculated by getting the difference between the deliveryDistance and 1000 metres(1km), and eliminates every change of a negative value by returning at least 0 using the Math.max() function.

The resulting value is further divided by 500, to determine how many 500 meters interval is added to the base threshold of 1000 metres(1km) hence serves as the multiplier for the additional fee. (at €1 per extra 500 meters interval).

The value is now rounded up to the nearest whole number using Math.ceil() funtion. To ensures that even fractions of the 500 metres interval is returned as a whole number. For example, if the result is 1.34, it will be rounded up to 2.
 -->

* **Mini surcharge:** A mini surcharge of €0.5 is applied for every item in the cart that exceeds 4 items.

* **Bulk fee:** An extra fee of €1.2 is added to the delivery fee for cart items greater than 12
