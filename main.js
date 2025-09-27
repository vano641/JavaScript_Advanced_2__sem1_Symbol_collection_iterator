// Массив книг:
const books =[ 
    {
        title: "1984",
        author: "Georg Orwell"
    },
    {
        title: "Brave New World",
        author: "Aldous Huxley"
    },
    {
        title: "Fahrenheit 451",
        author: "Ray Bradbury"
    }
];

books[Symbol.iterator] = function () {
    return {
        current: 0,
        to: this.length,
        next() {
            return this.current < this.to ? {done: false, value: books[this.current++]} : {done : true};
        }
    }
}

for (let book of books) {
    console.log(`Название: ${book.title}, Автор ${book.author}`);
    // Название: 1984, Автор Georg Orwell
    // Название: Brave New World, Автор Aldous Huxley
    // Название: Fahrenheit 451, Автор Ray Bradbury
}
