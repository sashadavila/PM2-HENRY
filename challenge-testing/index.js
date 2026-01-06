class carritodecompra {
    constructor() {
        this.productos=[];

    };
    agregarproducto(objeto){
        this.productos.push(objeto);


    };
    calculartotal(){
        return  this.productos.reduce((acum,producto)=> acum += producto.precio*producto.cantidad,0)


    };
    aplicardescuento(descuento){
        const total= this.calculartotal()
        return total - (total*descuento) /100


    };

}


module.exports = {
    carritodecompra
}