// --- ETAPA 1: Definição das Models Base ---
// Interfaces definem a "forma" do objeto para o compilador
interface Category {
    id: number;
    name: string;
}

interface Product {
    id: number;
    name: string;
    price: number;
    category: Category;
}

// --- ETAPA 2: Gerenciamento de Usuários (Roles) ---
// Literal Type garante que só aceitemos esses dois valores exatos
type UserRole = "ADMIN" | "CUSTOMER";

interface User {
    id: number;
    username: string;
    email: string;
    role: UserRole;
}

// --- ETAPA 3: Lógica do Carrinho (Cart) ---
interface CartItem {
    product: Product;
    quantity: number;
}

class Cart {
    private items: CartItem[] = [];

    // DESAFIO 1: .some() verifica se o produto já está no carrinho
    public addItem(product: Product, quantity: number): void {
        const productExists = this.items.some(item => item.product.id === product.id);

        if (productExists) {
            // Se existe, usamos .map() para criar um novo array com a quantidade atualizada
            this.items = this.items.map(item => 
                item.product.id === product.id 
                ? { ...item, quantity: item.quantity + quantity } 
                : item
            );
        } else {
            // Se não existe, adicionamos o novo item
            this.items.push({ product, quantity });
        }
    }

    // DESAFIO 2: .reduce() para somar a quantidade total de unidades
    public getTotalItems(): number {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // DESAFIO 3: .reduce() para calcular o preço final da compra
    public getFinalPrice(): number {
        return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }
}

// --- TESTE PRÁTICO (Simulando o sistema) ---
const catSuplementos: Category = { id: 1, name: "Suplementos" };

const omega3: Product = { 
    id: 101, 
    name: "Ômega 3 Dark Lab", 
    price: 119.90, 
    category: catSuplementos 
};

const meuCarrinho = new Cart();

// Adicionando produtos (Note que adicionamos o mesmo ID duas vezes)
meuCarrinho.addItem(omega3, 1);
meuCarrinho.addItem(omega3, 2); 

console.log("--------------------------------------");
console.log(`🛒 Total de unidades no carrinho: ${meuCarrinho.getTotalItems()}`); // Esperado: 3
console.log(`💰 Valor Final da Compra: R$ ${meuCarrinho.getFinalPrice().toFixed(2)}`);
console.log("--------------------------------------");
// Etapa 2: Gerenciamento de Usuários
type UserRole = "ADMIN" | "CUSTOMER"; // Literal Type para segurança

interface User {
    id: number;
    username: string;
    email: string;
    role: UserRole;
}

// Exemplo de uso (opcional, apenas para testar a tipagem)
const admin: User = {
    id: 1,
    username: "seu_nome",
    email: "teste@teste.com",
    role: "ADMIN" // Se tentar colocar "GERENTE", o TypeScript dará erro!
};