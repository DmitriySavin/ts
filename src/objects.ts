let user: { UserName: string; email: string; isOnline: boolean } = {
  UserName: "Alex",
  email: "Alex@e.com",
  isOnline: true,
};

console.log(user);


interface Author {
    UserName: string,
    email: string,
    isOnline: boolean,
    age: number
}

const authorDima: Author = {
    UserName: "dima",
    email: "dima@e.com",
    isOnline: true,
    age: 17,
}


interface Post {
    title: string,
    body: string,
    tags: string,
    created: Date, 
    author: Author
}


const post: Post = {
    title: "front",
    body: "ts",
    tags: "aa",
    created: new Date(),
    author: authorDima
} 

console.log(post);
