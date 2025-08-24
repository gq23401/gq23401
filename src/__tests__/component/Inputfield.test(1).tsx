import { render, fireEvent, act } from "@testing-library/react";
import '@testing-library/jest-dom';
import Inputfield from "../../component/Inputfield"

describe("Input field component", () => {
    it("Renders and functions as expected", () => {
        const {getByLabelText} = render(<Inputfield label="custom delivery input"/>)
        const inputElement = getByLabelText("custom delivery input")
        expect(inputElement).toBeInTheDocument()

        act(() => {
            fireEvent.change(inputElement, { target: { value: 1500 }})
        })

        expect(inputElement).toHaveValue("1500")
    })
})
