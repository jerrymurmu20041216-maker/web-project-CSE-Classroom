import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


const home = document.getElementById("home");
const popup = document.getElementById("popup");
const bookList = document.getElementById("booklist");
const searchBox = document.querySelector(".Searchbox");
const searchBtn = document.querySelector(".Search");


let books = [];


loadBooks();


home.onclick = function () {

    if (popup.style.display === "block") {
        popup.style.display = "none";
    } else {
        popup.style.display = "block";
    }

};



async function loadBooks(){

    books = [];

    const querySnapshot = await getDocs(collection(db,"books"));

    querySnapshot.forEach((doc)=>{

        books.push({
            id: doc.id,
            ...doc.data()
        });

    });

    displayBooks();

}



async function addBook(){

    const name = document.getElementById("bookName").value.trim();
    const category = document.getElementById("bookCategory").value;
    const pdf = document.getElementById("bookPDF").value.trim();


    if(name === "" || category === "" || pdf === ""){
        alert("Please fill all fields.");
        return;
    }


    await addDoc(collection(db,"books"),{

        name:name,
        category:category,
        pdf:pdf

    });


    await loadBooks();


    document.getElementById("bookName").value="";
    document.getElementById("bookCategory").value="";
    document.getElementById("bookPDF").value="";


    popup.style.display="none";

}


window.addBook = addBook;



function displayBooks(){

    bookList.innerHTML="";


    if(books.length===0){

        bookList.innerHTML="<h2>No books available.</h2>";
        return;

    }


    books.forEach((book,index)=>{


        bookList.innerHTML += `

        <div class="bookCard">

            <h3>${book.name}</h3>

            <p><b>Category:</b> ${book.category}</p>

            <a href="${book.pdf}" target="_blank">
                📖 Open PDF
            </a>

            <br><br>

            <button class="deleteBtn"
            onclick="deleteBook(${index})">
            🗑 Delete
            </button>

        </div>

        `;


    });


}



async function deleteBook(index){


    if(confirm("Are you sure you want to delete this book?")){


        await deleteDoc(
            doc(db,"books",books[index].id)
        );


        await loadBooks();


    }


}


window.deleteBook = deleteBook;



function showBooks(category){


    bookList.innerHTML="";


    const filteredBooks = books.filter(
        book=>book.category===category
    );


    if(filteredBooks.length===0){

        bookList.innerHTML="<h2>No books found.</h2>";
        return;

    }



    filteredBooks.forEach((book)=>{


        const index = books.indexOf(book);


        bookList.innerHTML += `

        <div class="bookCard">

            <h3>${book.name}</h3>

            <p><b>Category:</b> ${book.category}</p>

            <a href="${book.pdf}" target="_blank">
                📖 Open PDF
            </a>

            <br><br>

            <button class="deleteBtn"
            onclick="deleteBook(${index})">
            🗑 Delete
            </button>

        </div>

        `;


    });


}


window.showBooks = showBooks;



searchBtn.onclick=function(){


    const keyword = searchBox.value.toLowerCase().trim();


    if(keyword===""){

        displayBooks();
        return;

    }


    const results = books.filter(book=>

        book.name.toLowerCase().includes(keyword)
        ||
        book.category.toLowerCase().includes(keyword)

    );



    bookList.innerHTML="";



    if(results.length===0){

        bookList.innerHTML="<h2>No books found.</h2>";
        return;

    }



    results.forEach((book)=>{


        const index = books.indexOf(book);



        bookList.innerHTML += `

        <div class="bookCard">

            <h3>${book.name}</h3>

            <p><b>Category:</b> ${book.category}</p>

            <a href="${book.pdf}" target="_blank">
                📖 Open PDF
            </a>

            <br><br>

            <button class="deleteBtn"
            onclick="deleteBook(${index})">
            🗑 Delete
            </button>

        </div>

        `;


    });


};