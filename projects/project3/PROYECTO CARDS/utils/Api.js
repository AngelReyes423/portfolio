class Api {
    constructor(baseUrl, showSpinner, hideSpinner) {
        this._baseUrl = baseUrl;
        this._showSpinner = showSpinner;
        this._hideSpinner = hideSpinner;
    }

    getCards() {
        this._showSpinner(); 
        return fetch(`${this._baseUrl}/cards`)
            .then((res) => {
                if (!res.ok) return Promise.reject(`Error: ${res.status}`);
                return res.json();
            })
            .finally(() => {
                this._hideSpinner(); 
            });
    }

    createCard(data) {
        this._showSpinner();
        return fetch(`${this._baseUrl}/cards`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })
        .then((res) => {
            if (!res.ok) return Promise.reject(`Error: ${res.status}`);
            return res.json();
        })
        .finally(() => {
            this._hideSpinner();
        });
    }

    deleteCard(cardId) {
        this._showSpinner();
        return fetch(`${this._baseUrl}/cards/${cardId}`, {
            method: "DELETE",
        })
        .then((res) => {
            if (!res.ok) return Promise.reject(`Error: ${res.status}`);
            return res.json();
        })
        .finally(() => {
            this._hideSpinner();
        });
    }
}

export default Api;