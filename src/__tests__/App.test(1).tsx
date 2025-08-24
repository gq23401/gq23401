import App from "../App"
import '@testing-library/jest-dom';
import { render, fireEvent, act, waitFor } from "@testing-library/react";
import * as Yup from "yup";
import { validateInputSchema } from "../utils/input-validation";


describe("Delivery fee app", () => {
    it("Renders properly", () => {
        const { getByRole, getByLabelText, getByTestId } = render(<App />)

        expect(getByRole("button", { name: "Calculate Fee"})).toBeInTheDocument()
        expect(getByTestId("delivery-fee-display")).toHaveTextContent(/Delivery fee: € 0.00/g)
        expect(getByLabelText("Cart Value (€)")).toBeInTheDocument()
        expect(getByLabelText("Number of items")).toBeInTheDocument()
        expect(getByLabelText("Delivery distance (meters)")).toBeInTheDocument()
    })

    it('validates the input values through the Yup validation schema', async () => {
    
        const validData = {
            cartValue: 8.90,
			numberOfItems: 3,
			deliveryDistance: 1401
        };
    
        await expect(validateInputSchema.validate(validData)).resolves.toBe(validData);
    
        const invalidData = {
            cartValue: 0,
			numberOfItems: 0,
			deliveryDistance: 0
        };
    
        await expect(validateInputSchema.validate(invalidData)).rejects.toThrow(Yup.ValidationError);
        
      });

    it("functions as expected", async () => {
        const { getByRole, getByLabelText, getByTestId, queryByText } = render(<App />)

        const calculateButton = getByRole("button", { name: "Calculate Fee"})
        const cartValueInput = getByLabelText("Cart Value (€)")
        const cartItemsInput = getByLabelText("Number of items")
        const deliveryDistanceInput = getByLabelText("Delivery distance (meters)")

        act(() => {
            fireEvent.click(calculateButton)
        })

        await waitFor(() => expect(queryByText(/cart value cannot be zero/)).toBeInTheDocument());
        expect(queryByText(/cart quantity cannot be zero/)).toBeInTheDocument();
        expect(queryByText(/delivery distance cannot be zero/)).toBeInTheDocument();


        act(() => {
            fireEvent.change(cartValueInput, { target: { value: 8.90 }})
        })
        act(() => {
            fireEvent.change(cartItemsInput, { target: { value: 3 }})
        })
        act(() => {
            fireEvent.change(deliveryDistanceInput, { target: { value: 1000 }})
        })

        act(() => {
            fireEvent.click(calculateButton)
        })

        await waitFor(() => expect(getByTestId("delivery-fee-display")).toHaveTextContent(/Additional cart fee: € 1.10/g))
        await waitFor(() => expect(getByTestId("delivery-fee-display")).toHaveTextContent(/Rush hour fee: € 0.00/g))
        await waitFor(() => expect(getByTestId("delivery-fee-display")).toHaveTextContent(/Total fee: € 3.10/g))
        await waitFor(() => expect(getByTestId("delivery-fee-display")).toHaveTextContent(/Delivery fee: € 3.10/g))

    })
})
