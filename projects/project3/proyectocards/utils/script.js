import PopupWithForm from "../scripts/components/PopupWithForm.js";
import UserInfo from "../scripts/components/UserInfo.js";
import Card from "../scripts/components/Card.js";
import Section from "../scripts/components/Section.js";
import Popup from "../scripts/components/Popup.js";
import Api from "./Api.js";

const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

const userInfoImage = document.querySelector(".top__image");
const userInfoEdit = document.querySelector(".user__info--edit");
const cardAddButton = document.querySelector(".card__button");
const formName = document.querySelector(".form__name");
const formDescription = document.querySelector(".form__description");
const formImage = document.querySelector(".form__image");
const userInfoName = document.querySelector(".profile__name");
const userInfoDescription = document.querySelector(".profile__description");
const popupTitle = document.querySelector(".popup__title-text");

const inputName = document.querySelector(".form__name");
const inputDescription = document.querySelector(".form__description");
const inputImage = document.querySelector(".form__image");
const saveBtn = document.querySelector(".form__button--save");

const errorName = document.getElementById("error-name");
const errorDescription = document.getElementById("error-description");
const errorImage = document.getElementById("error-image");

const spinner = document.getElementById("spinner");
const showSpinner = () => spinner.classList.add("active");
const hideSpinner = () => spinner.classList.remove("active");

const api = new Api("https://6afca3a8892984c4494bd0a3.mockapi.io/umas/v1", showSpinner, hideSpinner);
const userInfo = new UserInfo(".top__container");
let modoEdicion = false;

// Recuperar imagen guardada
const savedImage = localStorage.getItem("umaImage");
if (savedImage) {
    userInfoImage.src = savedImage;
}

// Temas
const savedTheme = localStorage.getItem("theme") || "dark";
htmlElement.setAttribute("data-theme", savedTheme);

themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme); 
});

// --- CONFIGURACIÓN DEL POPUP DE INFO (VER MÁS) ---
const infoPopup = new Popup("#info-popup");
infoPopup.setEventListeners();

const infoTitle = document.querySelector(".info-title");
const infoImage = document.querySelector(".info-image");
const infoDescription = document.querySelector(".info-description");

// --- CONFIGURACIÓN DE SECTION ---
const renderer = (uma) => {
    const card = new Card(
        uma, 
        "#card__template", 
        (cardId, cardElement) => {
            api.deleteCard(cardId)
                .then(() => {
                    cardElement.remove();
                    console.log("Tarjeta eliminada");
                })
                .catch((err) => console.error("Error al eliminar:", err));
        },
        (data) => {
            infoTitle.textContent = data.title;
            infoImage.src = data.link;
            infoDescription.textContent = data.description;
            infoPopup.open();
        }
    );
    return card.generateCard();
};

const cardList = new Section({
    items: [],
    renderer: renderer
}, ".card__container");

// --- TRAER TARJETAS DE LA API ---
api.getCards()
    .then((cardsData) => {
        cardsData.reverse().forEach((uma) => {
            cardList.addItem(renderer(uma)); 
        });
    })
    .catch((err) => console.error("Error al traer tarjetas:", err));

// --- POPUPS Y VALIDACIÓN ---
const popup = new PopupWithForm(".popup__overlay", (values) => {
    if (!values.title.trim() || !values.link.trim()) {
        console.error("Validación fallida: El título y la URL son obligatorios.");
        return; 
    }

    if (modoEdicion) {
        userInfo.setUserInfo(values.title, values.description);
        userInfoImage.src = values.link;
        localStorage.setItem("umaImage", values.link);
    } else {
        api.createCard(values)
            .then((newCardData) => {
                cardList.addItem(renderer(newCardData));
            })
            .catch((err) => console.error("Error al agregar tarjeta:", err));
    }
});

popup.setEventListeners();

// --- FUNCIONES DE VALIDACIÓN ---
function validateForm() {
    let isValid = true;

    if (inputName.value.trim().length < 2) {
        errorName.classList.add("visible");
        inputName.classList.add("invalid");
        isValid = false;
    } else {
        errorName.classList.remove("visible");
        inputName.classList.remove("invalid");
    }

    if (inputDescription.value.trim().length < 2) {
        errorDescription.classList.add("visible");
        inputDescription.classList.add("invalid");
        isValid = false;
    } else {
        errorDescription.classList.remove("visible");
        inputDescription.classList.remove("invalid");
    }

    if (inputImage.value.trim().length === 0) {
        errorImage.classList.add("visible");
        inputImage.classList.add("invalid");
        isValid = false;
    } else {
        errorImage.classList.remove("visible");
        inputImage.classList.remove("invalid");
    }

    saveBtn.disabled = !isValid;
    saveBtn.style.opacity = isValid ? "1" : "0.5";
    saveBtn.style.cursor = isValid ? "pointer" : "not-allowed";
}

function resetFormErrors() {
    errorName.classList.remove("visible");
    errorDescription.classList.remove("visible");
    errorImage.classList.remove("visible");
    inputName.classList.remove("invalid");
    inputDescription.classList.remove("invalid");
    inputImage.classList.remove("invalid");
}

inputName.addEventListener("input", validateForm);
inputDescription.addEventListener("input", validateForm);
inputImage.addEventListener("input", validateForm);

// --- EVENTOS DE APERTURA CON VALIDACIÓN ---
userInfoEdit.addEventListener("click", () => {
    modoEdicion = true;
    const { name, description } = userInfo.getUserInfo();
    
    formName.value = name;
    formDescription.value = description;
    formImage.value = userInfoImage.src;
    
    popupTitle.textContent = "Editar uma";
    resetFormErrors();
    validateForm();
    popup.open();
});

cardAddButton.addEventListener("click", () => {
    modoEdicion = false;
    
    formName.value = "";
    formDescription.value = "";
    formImage.value = "";
    
    popupTitle.textContent = "Añade uma";
    resetFormErrors();
    validateForm();
    popup.open();
});