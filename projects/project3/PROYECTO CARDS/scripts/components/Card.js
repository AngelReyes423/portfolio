class Card {
    constructor(data, selector, handleDeleteCard) {
        this._data = data;
        this._selector = selector;
        this._handleDeleteCard = handleDeleteCard; 
    }

    _getTemplate() {
        const cardElement = document
            .querySelector(this._selector)
            .content
            .querySelector(".cards")
            .cloneNode(true);
        
        return cardElement;
    }

    generateCard() {
        this._element = this._getTemplate();
        
        this._title = this._element.querySelector(".card__title");
        this._image = this._element.querySelector(".card__image");
        this._description = this._element.querySelector(".card__description");
        this._likeButton = this._element.querySelector(".card__like");
        this._deleteButton = this._element.querySelector(".card__delete");

        this._title.textContent = this._data.title;
        this._image.src = this._data.link;
        this._image.alt = this._data.title;
        this._description.textContent = this._data.description;
        
        // Configurar estado inicial del like
        this._likeButton.textContent = "♡";

        this._setEventListeners(); 
        
        return this._element;
    }

    _setEventListeners() {
        this._likeButton.addEventListener("click", () => {
            this._handleLikeClick();
        });

        this._deleteButton.addEventListener("click", () => {
            this._handleDeleteCard(this._data.id, this._element);
        });
    }

    _handleLikeClick() {
        this._likeButton.classList.toggle("card__like--active");
        
        if (this._likeButton.classList.contains("card__like--active")) {
            this._likeButton.textContent = "♥";
            console.log(`❤️ Like en "${this._data.title}"`);
        } else {
            this._likeButton.textContent = "♡";
            console.log(`🤍 Dislike en "${this._data.title}"`);
        }
    }
}

export default Card;