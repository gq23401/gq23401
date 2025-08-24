import { DeliveryOutputType } from "./types";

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

	const smallOrderSurcharge = Math.max(0, 10 - cartValue);

	const baseFee = 2;

	const additionalDistanceFee =
		Math.ceil(Math.max(0, deliveryDistance - 1000) / 500)

	const miniSurcharge = numberOfItems >= 5 ? (numberOfItems - 4) * 0.5 : 0;

	const bulkFee = numberOfItems > 12 ? 1.2 : 0;

	const totalSurcharge = smallOrderSurcharge + miniSurcharge + bulkFee;

	let totalFee = baseFee + additionalDistanceFee + totalSurcharge;
	const plainfee = baseFee + additionalDistanceFee + totalSurcharge

	const isFridayRush = isRushHour(new Date(), 15, 19);
	if (isFridayRush) {
		totalFee *= 1.2;
	}

	if (cartValue >= 200 || cartValue <= 0) {
		return {
			fee: 0,
			additionalCartFee: totalSurcharge,
			rushHourFee: totalFee - plainfee,
			grossFee: totalFee
		};
	}

	return {
		additionalCartFee: additionalDistanceFee + totalSurcharge,
		fee: Math.min(totalFee, 15),
		grossFee: totalFee,
		rushHourFee: totalFee - plainfee
	};

};

export const renderCalculatedFee = (
	cartValue: number,
	numberOfItems: number,
	deliveryDistance: number,
	callback: (value: DeliveryOutputType) => void
) => {

	const calculatedFee = calculateDeliveryFee(
		cartValue,
		numberOfItems,
		deliveryDistance
	);

	callback(calculatedFee);
};
