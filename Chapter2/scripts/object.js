let book = {
  title: 'JavaScript本格入門',
  price: 2980,
  publisher: '技術評論社',
}

console.log(book.title);
console.log(book['title']);

book.author = 'Y.Yamada';
book.title = '改訂3版 JavaScript本格入門';

console.log(book.author);
console.log(book.title);