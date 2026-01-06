const { carritodecompra } = require("./index")

describe('debepasar', () => {
    it('holamundo', () => {
        expect("holamundo").toEqual("holamundo");
    });
});

describe('carrito de compra', () => {
    it('el carrito de compra existe', () => {
        expect(carritodecompra).toBeDefined();
        expect(carritodecompra).toBeInstanceOf(Function);
    });
    it('puede instanciar objetos de su clase ', () => {
        const carrito = new carritodecompra()
        expect(carrito).toBeInstanceOf(carritodecompra);


    });
    it('debe tener lossiguientes metodos', () => {
        expect(carritodecompra.prototype.agregarproducto).toBeDefined();
        expect(carritodecompra.prototype.calculartotal).toBeDefined();
        expect(carritodecompra.prototype.aplicardescuento).toBeDefined();
        expect(carritodecompra.prototype.constructor).toBeDefined();

    });

});

describe('constructor', () => {


    it('iniciar como array vacio ', () => {
        const carrito = new carritodecompra();

        expect(Array.isArray(carrito.productos)).toBe(true);

    });


});


describe('agregar producto', () => {
    it('recibe un objeto representando a un producto y lo agrega al carrito', () => {
        const carrito = new carritodecompra();
        const nuevoproducto = {
            nombre: "tv",
            precio: 200,
            cantidad: 2,
            marca: "samsung",

        }
        carrito.agregarproducto(nuevoproducto);


        expect(carrito.productos).toEqual([nuevoproducto]);
        expect(carrito.productos).toContain(nuevoproducto);
        expect(carrito.productos.length).toBe(1);

    });

});

describe('calculartotal', () => {
    it('calcula el total de la compra ', () => {
        const carrito = new carritodecompra();
        const arrayproducto = [
            {
                nombre: "tv",
                precio: 200,
                cantidad: 2,
                marca: "samsung",
            },
            {
                nombre: "tv2",
                precio: 100,
                cantidad: 3,
                marca: "samsung",
            },
            {
                nombre: "tv3",
                precio: 300,
                cantidad: 4,
                marca: "samsung",
            },
            {
                nombre: "tv4",
                precio: 100,
                cantidad: 5,
                marca: "samsung",
            }
        ]
        arrayproducto.forEach(productos => carrito.agregarproducto(productos));

            expect(carrito.calculartotal()).toBe(2400);
    });

});


describe('aplicar descuento', () => {
    it('descuento al total de la compra ', () => {
        const carrito = new carritodecompra();
        const arrayproducto = [
            {
                nombre: "tv",
                precio: 200,
                cantidad: 2,
                marca: "samsung",
            },
            {
                nombre: "tv2",
                precio: 100,
                cantidad: 3,
                marca: "samsung",
            },
            {
                nombre: "tv3",
                precio: 300,
                cantidad: 4,
                marca: "samsung",
            },
            {
                nombre: "tv4",
                precio: 100,
                cantidad: 5,
                marca: "samsung",
            }
        ]
        arrayproducto.forEach(productos => carrito.agregarproducto(productos));

        expect(carrito.aplicardescuento(0)).toBe(2400);
        expect(carrito.aplicardescuento(10)).toBe(2160);
        expect(carrito.aplicardescuento(50)).toBe(1200);

    });
    
});
