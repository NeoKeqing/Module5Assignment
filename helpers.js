
//pure function
//deosnt modify any external state
//doesnt depend on server or database for unit testing


export function getStockStatus(quantity) {
    if (quantity > 0) {
        return "In stock";
    }

    return "Out of stock";
}
