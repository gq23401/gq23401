import { calculateDeliveryFee } from "../../utils/calculator-function";

describe('Delivery Fee Calculator', () => {

  it('should add a small order charge to the delivery fee', () => {
    const cartValue = 8.90;
    const deliveryDistance = 1000;
    const numberOfItems = 3;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("3.10");
  });

  it('should add additional distance charge to the delivery fee', () => {
    const cartValue = 12.50;
    const deliveryDistance = 1501;
    const numberOfItems = 3;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("4.00");
  });

  it('add a mini surcharge to the delivery fee', () => {
    const cartValue = 30.00;
    const deliveryDistance = 1200;
    const numberOfItems = 7;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("4.50");
  });

  it('should add a bulk fee charge for items greater than 12', () => {
    const cartValue = 50.00;
    const deliveryDistance = 800;
    const numberOfItems = 14;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("7.20");
  });

  it('returns a free delivery fee for cart value greater than or equal to 200€', () => {
    const cartValue = 250.00;
    const deliveryDistance = 1000;
    const numberOfItems = 5;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("0.00");
  });

});


describe("Friday rush hour test", () => {

    beforeEach(() => {
        jest.useFakeTimers({
            now: new Date(2024, 0, 12, 15, 0, 0).getTime(), // Friday, January 12th, 2024, 3:00 PM
        });
    })

  it("should add additional charge on fridays rush hour", () => {
    const cartValue = 30.00;
    const deliveryDistance = 1200;
    const numberOfItems = 5;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("4.20"); // (3.50 * 1.2) rounded to 2 decimal places
  });

  it('should not exceed the maximum delivery fee of 15€', () => {
    const cartValue = 100.00;
    const deliveryDistance = 5000;
    const numberOfItems = 20;

    const deliveryFee = calculateDeliveryFee(cartValue, numberOfItems, deliveryDistance);

    expect(deliveryFee.toFixed(2)).toBe("15.00");
  });
})
