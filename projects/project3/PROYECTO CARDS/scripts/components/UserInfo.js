class UserInfo {
    constructor(selector) {
        this._selector = selector;
        this._element = document.querySelector(selector);
        this._nameElement = this._element.querySelector(".profile__name");
        this._descriptionElement = this._element.querySelector(".profile__description");
        
     
        this._loadUserInfo();
    }

    getUserInfo() {
        return {
            name: this._nameElement.textContent,
            description: this._descriptionElement.textContent
        };
    }

    setUserInfo(name, description) {
        this._nameElement.textContent = name;
        this._descriptionElement.textContent = description;
        
        localStorage.setItem("umaName", name);
        localStorage.setItem("umaDescription", description);
    }

    _loadUserInfo() {
        const savedName = localStorage.getItem("umaName");
        const savedDesc = localStorage.getItem("umaDescription");

        if (savedName && savedDesc) {
            this._nameElement.textContent = savedName;
            this._descriptionElement.textContent = savedDesc;
        }
    }
}

export default UserInfo;