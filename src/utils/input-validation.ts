import * as Yup from "yup";

export const validateInputSchema = Yup.object().shape({
    cartValue: Yup.number()
        .required("cart value is required")
        .min(1, "cart value cannot be zero"),
    numberOfItems: Yup.number()
        .required("cart quantity is required")
        .min(1, "cart quantity cannot be zero"),
    deliveryDistance: Yup.number()
        .required("delivery distance is required")
        .min(1, "delivery distance cannot be zero"),
});
