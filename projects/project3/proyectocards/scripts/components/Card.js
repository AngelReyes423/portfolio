class Card {
    constructor(data, selector, handleDeleteCard, handleOpenInfo) {
        this._data = data;
        this._selector = selector;
        this._handleDeleteCard = handleDeleteCard; 
        this._handleOpenInfo = handleOpenInfo;
        
        this._likes = this._data.likes || 0;
        this._isLiked = false;
    }

    _getTemplate() {
        const cardElement = document.querySelector(this._selector).content.querySelector(".cards").cloneNode(true);
        return cardElement;
    }

    generateCard() {
        this._element = this._getTemplate();
        
        this._title = this._element.querySelector(".card__title");
        this._imageContainer = this._element.querySelector(".card__image-container");
        this._image = this._element.querySelector(".card__image");
        this._description = this._element.querySelector(".card__description");
        this._likeButton = this._element.querySelector(".card__like");
        this._likeIcon = this._element.querySelector(".card__like-icon");
        this._likeCount = this._element.querySelector(".card__like-count");
        this._deleteButton = this._element.querySelector(".card__delete");
        this._detailsButton = this._element.querySelector(".card__details");
        this._heartAnimation = this._element.querySelector(".heart-animation");

        this._title.textContent = this._data.title;
        this._image.src = this._data.link;
        this._image.alt = this._data.title;
        this._description.textContent = this._data.description;
        
        this._likeIcon.textContent = "♡";
        this._likeCount.textContent = this._likes;

        this._setEventListeners(); 
        return this._element;
    }

    _setEventListeners() {
        this._likeButton.addEventListener("click", () => {
            this._toggleLike();
        });

        // DOBLE CLIC EN LA IMAGEN
        this._imageContainer.addEventListener("dblclick", () => {
            this._triggerHeartAnimation();
            if (!this._isLiked) {
                this._toggleLike(true);
            }
        });

        this._deleteButton.addEventListener("click", () => {
            this._handleDeleteCard(this._data.id, this._element);
        });

        // ABRIR POPUP DE INFO
        this._detailsButton.addEventListener("click", () => {
            this._handleOpenInfo(this._data);
        });
    }

    _toggleLike(forceLike = false) {
        if (this._isLiked && !forceLike) {
            this._isLiked = false;
            this._likes--;
            this._likeIcon.textContent = "♡";
            this._likeButton.classList.remove("card__like--active");
        } else if (!this._isLiked || forceLike) {
            this._isLiked = true;
            this._likes++;
            this._likeIcon.textContent = "♥";
            this._likeButton.classList.add("card__like--active");
        }
        this._likeCount.textContent = this._likes;
    }

    _triggerHeartAnimation() {
        this._heartAnimation.classList.remove("active");
        void this._heartAnimation.offsetWidth;
        this._heartAnimation.classList.add("active");
    }
}

export default Card;