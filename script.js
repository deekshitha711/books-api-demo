function searchBooks() {
    const query = document.getElementById("search").value;

    const url = `https://www.googleapis.com/books/v1/volumes?q=${query}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            const list = document.getElementById("results");
            list.innerHTML = "";

            data.items.forEach(book => {
                const title = book.volumeInfo.title;
                const authors = book.volumeInfo.authors
                    ? book.volumeInfo.authors.join(", ")
                    : "Unknown";

                const li = document.createElement("li");
                li.innerText = `${title} — ${authors}`;
                list.appendChild(li);
            });
        })
        .catch(error => console.log(error));
}
