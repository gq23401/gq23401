const isRushHour = (
	date: Date,
	startHour: number,
	endHour: number
): boolean => {
	const currentHour = date.getHours();
	const isFriday = date.getDay();
	return isFriday === 5 && currentHour >= startHour && currentHour <= endHour;
};

export const calculateDeliveryFee = (
	cartValue: number,
	numberOfItems: number,
	deliveryDistance: number
) => {
	// Check if the delivery is free or not required
	if (cartValue >= 200 || cartValue <= 0) {
		return 0;
	}
	// Small order surcharge
	const smallOrderSurcharge = Math.max(0, 10 - cartValue);

	/*****************************************************************************************************
	 * Base delivery fee for the first 1000 meters is €2
	 * but in a scenario where the delivery distance is less than 1000 meters then the base fee is €2
	 * this is only reasonable not to over charge a customer
	 *****************************************************************************************************/
	const baseFee = deliveryDistance < 1000 ? 1 : 2;

	// Additional fee for every 500 meters beyond the first kilometer
	const additionalDistanceFee =
		Math.ceil(Math.max(0, deliveryDistance - 1000) / 500) * 1;

	// Mini surcharge where number of cart items is greater than or equal to five
	const miniSurcharge = numberOfItems >= 5 ? (numberOfItems - 4) * 0.5 : 0;

	// Extra "bulk" fee for cart items greater than 12
	const bulkFee = numberOfItems > 12 ? 1.2 : 0;

	// Total surcharge for items and small order
	const totalSurcharge = smallOrderSurcharge + miniSurcharge + bulkFee;

	// Sum the delivery fee before rush hours on Fridays
	let totalFee = baseFee + additionalDistanceFee + totalSurcharge;

	// Apply rush hour charges on Fridays from 3pm (15) - 7PM (19); using a 24-hour format
	const isFridayRush = isRushHour(new Date(), 15, 19);
	if (isFridayRush) {
		totalFee *= 1.2;
	}

	// Set the total delivery fee limit at 15€
	return Math.min(totalFee, 15);
};

export const renderCalculatedFee = (
	cartValue: number,
	numberOfItems: number,
	deliveryDistance: number,
	callback: (value: number) => void
) => {
	const calculatedFee = calculateDeliveryFee(
		cartValue,
		numberOfItems,
		deliveryDistance
	);
	callback(calculatedFee);
};
