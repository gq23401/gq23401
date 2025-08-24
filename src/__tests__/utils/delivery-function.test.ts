import { calculateDeliveryFee } from "../../utils/delivery-function";

describe("Delivery Fee Calculator", () => {
	it("should add a small order charge to the delivery fee", () => {
		const cartValue = 8.9;
		const deliveryDistance = 1000;
		const numberOfItems = 3;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("3.10");
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("1.10");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("3.10");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("0.00");
	});

	it("should add additional distance charge to the delivery fee", () => {
		const cartValue = 12.5;
		const deliveryDistance = 1501;
		const numberOfItems = 3;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("4.00");
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("2.00");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("4.00");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("0.00");
	});

	it("adds a mini surcharge to the delivery fee", () => {
		const cartValue = 30.0;
		const deliveryDistance = 1200;
		const numberOfItems = 7;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("4.50");
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("2.50");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("4.50");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("0.00");
	});

	it("should add a bulk fee charge for items greater than 12", () => {
		const cartValue = 50.0;
		const deliveryDistance = 800;
		const numberOfItems = 14;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("7.20");
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("6.20");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("7.20");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("0.00");
	});

	it("returns a free delivery fee for cart value greater than or equal to 200€", () => {
		const cartValue = 250.0;
		const deliveryDistance = 1600;
		const numberOfItems = 16;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("0.00"); //the final delivery fee
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("7.20");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("11.20");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("0.00");
	});
});

describe("Friday rush hour test", () => {
	beforeEach(() => {
		jest.useFakeTimers({
			now: new Date(2024, 0, 12, 15, 0, 0).getTime(), // Friday, January 12th, 2024, 3:00 PM
		});
	});

	it("should add additional charge on fridays rush hour", () => {
		const cartValue = 30.0;
		const deliveryDistance = 1200;
		const numberOfItems = 5;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("4.20");
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("1.50");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("4.20");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("0.70");
	});

	it("should not exceed the maximum delivery fee of €15", () => {
		const cartValue = 100.0;
		const deliveryDistance = 5000;
		const numberOfItems = 20;

		const calculatedFee = calculateDeliveryFee(
			cartValue,
			numberOfItems,
			deliveryDistance
		);

		expect(calculatedFee.fee.toFixed(2)).toBe("15.00");
		expect(calculatedFee.additionalCartFee.toFixed(2)).toBe("17.20");
		expect(calculatedFee.grossFee.toFixed(2)).toBe("23.04");
		expect(calculatedFee.rushHourFee.toFixed(2)).toBe("3.84");
	});
});
