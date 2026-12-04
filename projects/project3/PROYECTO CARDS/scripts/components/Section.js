class Section {
    constructor({ items, renderer }, containerSelector) {
        this._items = items;
        this._renderer = renderer;
        this._container = document.querySelector(containerSelector);
    }

    // Este método es el que usa renderItems por cada item
    render(item) {
        this.addItem(this._renderer(item));
    }

    renderItems() {
        this._items.forEach((item) => {
            this.render(item);
        });
    }

    addItem(element) {
        this._container.prepend(element);
    }
}

export default Section;





//RESPONSABILIDADES 
//AGREGAR AL DOM UN MONTON DE CARTAS AL INICIAR  LA APP
//AGREGAR AL DON UNA UNICA CARTA CADA VEZ QUE CREAMOS UNA USANDO LA API