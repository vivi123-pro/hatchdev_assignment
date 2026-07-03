class Product {
    private _id: number;
    private _name: string;
    private _price: number;
    private _description: string;

    constructor(id: number, name: string, price: number, description: string) {
        this._id = id;
        this._name = name;
        this._price = price;
        this._description = description;
    }

    public get id(): number {
        return this._id
    }

    public get name(): string {
        return this._name
    }

    public get price(): number {
        return this._price
    }

    public get description(): string {
        return this._description
    }

    public displayInfo(): void {
        console.log(`Product ID: ${this._id} | Name: ${this._name} | Price: $${this._price.toFixed(2)} | Description: ${this._description}`);
    }
}

class CartItem {
    private _product: Product;
    private _quantity: number;

    constructor(product: Product, quantity: number) {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than 0.");
        }
        this._product = product;
        this._quantity = quantity;
    }

    public get product(): Product {
        return this._product
    }

    public get quantity(): number {
        return this._quantity
    }

    public set quantity(newQuantity: number) {
        if(newQuantity > 0) {
            this._quantity = newQuantity;
        }
    }

    public increaseQuantity(): void {
            this._quantity++;
    }

    public decreaseQuantity(): void {
        if(this._quantity > 1) {
        this._quantity--;
        } else 
            console.log("Quantity cannot be less than 0.");
        }

    public getSubTotal(): number {
        return this._product.price * this._quantity;
    
    }
}

    


class Cart {
    private items: CartItem[] = [];

    public addItem(product: Product): void {
        const existingItem = this.items.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.increaseQuantity();
        } else {
            const newItem = new CartItem(product, 1);
            this.items.push(newItem)
        }
    }

    public removeItem(productId: number): void {
        const index = this.items.findIndex(item => item.product.id === productId);
        if(index !== -1) {
            this.items.splice(index, 1);
        } else {
            console.log(`Product with ID ${productId} not found in the cart.`);
        }
    }

    public totalPrice(): number {
        let total = 0;
        this.items.forEach(item => {
            total += item.getSubTotal();
        });
        return total;
    }

    public searchByName(productName: string): CartItem | undefined {
        return this.items.find(item => item.product.name.toLowerCase() === productName.toLowerCase());
    }

    public sortByPrice(): void {
        this.items.sort((a, b) => a.product.price - b.product.price);
    }

    public displayCart(): void {
        console.log("\n--- Cart Items ---");
        this.items.forEach(item => {
            console.log(`Product: ${item.product.name} | Quantity: ${item.quantity} | Subtotal: $${item.getSubTotal().toFixed(2)}`);
        });
        console.log(`Total Price: $${this.totalPrice().toFixed(2)}`);
    }

    public isEmpty(): boolean {
        return this.items.length === 0;
    }

    public itemCount(): number {
        let totalCount = 0;
        this.items.forEach(item => {
            totalCount += item.quantity;
        });
        return totalCount;
    }

    public clearCart(): void {
        this.items = [];
    }

    public highestPricedItem(): CartItem | undefined {
        if (this.isEmpty()) {
            return undefined;
        }
        
        this.items.sort((a, b) => b.product.price - a.product.price);
        return this.items[0];
    }

    public updateQuantity(productId: number, newQuantity: number): void {
        const item = this.items.find(item => item.product.id === productId);
        if (item) {
            if (newQuantity > 0) {
                item.quantity = newQuantity;
            } else {
                console.log("Quantity must be greater than 0.");
            }
        }}

    public applyDiscount(discountPercentage: number): void {
        if (discountPercentage < 0 || discountPercentage > 100) {
            console.log("Invalid discount percentage. It should be between 0 and 100.");
            return;
        }
        
        const discountFactor = (100 - discountPercentage) / 100;
        this.items.forEach(item => {
            const originalPrice = item.product.price;
            const discountedPrice = originalPrice * discountFactor;
                });

}}

const product1 = new Product(1, "Laptop", 999.99, "A high-performance laptop.");
const product2 = new Product(2, "Smartphone", 499.99, "A latest model smartphone.");
