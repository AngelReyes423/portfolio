class Popup {
    constructor(selector) {
        this._element = document.querySelector(selector);
        this._buttonClose = this._element.querySelector(".popup__close");
    }

    open() {
        this._element.classList.add("popup__open");
    }

    close() {
        this._element.classList.remove("popup__open");
    }

    setEventListeners() {
        this._buttonClose.addEventListener("click", () => {
            this.close();
        });
    }
}

export default Popup;