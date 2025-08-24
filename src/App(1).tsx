import { useState } from "react";
import { useFormik } from "formik";
import { DeliveryOutputType } from "./utils/types";
import { renderCalculatedFee } from "./utils/delivery-function";
import { validateInputSchema } from "./utils/input-validation";
import InputField from "./component/Inputfield";
import "./App.scss";

function App() {

	const [deliveryFee, setDeliveryFee] = useState<DeliveryOutputType>({
		fee: 0,
		additionalCartFee: 0,
		rushHourFee: 0,
		grossFee: 0
	});

	const formik = useFormik({
		initialValues: {
			cartValue: 0,
			numberOfItems: 0,
			deliveryDistance: 0
		},
		validationSchema: validateInputSchema,
		onSubmit: (values) => {	
			const { cartValue, numberOfItems, deliveryDistance } = values;

			renderCalculatedFee(cartValue, numberOfItems, deliveryDistance, setDeliveryFee);
		},
	});
	const { errors, touched, handleChange, handleSubmit, values } = formik;
	const { fee, additionalCartFee, rushHourFee, grossFee } = deliveryFee

	return (
		<>
			<div className="logo-outer" data-testid="outer-logo">
				<h2>Delivery fee app</h2>
			</div>
			<section className="app-container">
				<div className="calculator-container">
					<form onSubmit={handleSubmit}>
					<div className="logo-inner" data-testid="inner-logo">
						<h2>Delivery fee app</h2>
					</div>
						<InputField
							id="cartValue"
							type="number"
							name="cartValue"
							label="Cart Value (€)"
							title="cart value"
							placeholder="enter cart value"
							value={values.cartValue}
							onChange={handleChange}
							error={Boolean(errors.cartValue) && Boolean(touched.cartValue)}
							helperText={errors.cartValue ? errors.cartValue : null}
							className="input-field"
						/>
						<InputField
							id="numberOfItems"
							type="number"
							name="numberOfItems"
							label="Number of items"
							title="number of items"
							placeholder="enter cart quantity"
							value={values.numberOfItems}
							onChange={handleChange}
							error={Boolean(errors.numberOfItems) && Boolean(touched.numberOfItems)}
							helperText={errors.numberOfItems ? errors.numberOfItems : null}
							className="input-field"
						/>
						<InputField
							id="deliveryDistance"
							type="number"
							name="deliveryDistance"
							label="Delivery distance (meters)"
							title="delivery distance"
							placeholder="enter delivery distance"
							value={values.deliveryDistance}
							onChange={handleChange}
							error={Boolean(errors.deliveryDistance) && Boolean(touched.deliveryDistance)}
							helperText={errors.deliveryDistance ? errors.deliveryDistance : null}
							className="input-field"
						/>
						<button onClick={() => {handleSubmit}}>
							Calculate Fee
						</button>
					</form>
					<div className="display-fee" data-testid="delivery-fee-display">
						<div className="display-content">
							<p>Additional cart fee: <span> € {additionalCartFee.toFixed(2)}</span></p>
							<p>Rush hour fee: <span> € {rushHourFee.toFixed(2)}</span></p>
							<hr />
							<p>Total fee: <span> € {grossFee.toFixed(2)}</span></p>
							<hr />
							<p>Delivery fee: <span> € {fee.toFixed(2)}</span></p>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}

export default App;
