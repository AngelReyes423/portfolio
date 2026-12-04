import Popup from "./Popup.js";

class PopupWithForm extends Popup {
    constructor(selector, handleSubmit) {
        super(selector);
        this._handleSubmit = handleSubmit;
        this._form = this._element.querySelector(".form");
        this._inputs = this._element.querySelectorAll(".form__input");
    }

    getInputValues() {
        const values = {};
        this._inputs.forEach((input) => {
            values[input.name] = input.value;
        });
        return values;
    }

    setEventListeners() {
        super.setEventListeners();
        this._form.addEventListener("submit", (e) => {
            e.preventDefault();
            const values = this.getInputValues();
            this._handleSubmit(values);
            this.close();
        });
    }
}

export default PopupWithForm;