// --- BOOK SEARCH ---

const form = document.getElementById("search-form") as HTMLFormElement;
const list = document.getElementById("book-list") as HTMLUListElement;
const url = "https://www.dbooks.org/api/search/";

interface Book {
    id: string,
    title: string,
    subtitle: string,
    authors: string,
    image: string,
    url: string
}

interface SearchResult {
    status: string,
    total: number,
    books: Book[]
}

async function fetchBooks(term: string): Promise<SearchResult> {
    const response = await fetch(url + slugifyInput(term));
    const data = await response.json() as SearchResult;

    return data as SearchResult;
}

form.addEventListener("submit", async(event: SubmitEvent) => {
    event.preventDefault();

    const data = new FormData(event.target as HTMLFormElement);

    let input = data.get("query") as string;

    let result: SearchResult = await fetchBooks(input);

    list.innerHTML = "";

    if (!result.books) {
        list.append("No books found");
        return;
    }

    result.books
    .map((book) => addListItem(book))
    .forEach((listItem) => list.append(listItem));
});

function addListItem(book: Book): HTMLLIElement {
    const listItem = document.createElement("li");


    let bookAuthors = book.authors.split(",");
    let bookAuthor = bookAuthors.length > 1 ? bookAuthors[0] : bookAuthors;

    let bookTitle = book.title;


    listItem.innerHTML = `${bookAuthor} - ${bookTitle}`;
    return listItem;
}

function slugifyInput(input: string): string {
    return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// --- UPDATE TEXT ON BUTTON CLICK ---
const helloBtn = document.getElementById("helloBtn") as HTMLButtonElement;
const outputP = document.getElementById("output") as HTMLParagraphElement;

helloBtn.addEventListener("click", () => {
    outputP.innerHTML = "Hello from TypeScript!"
});

// --- INPUT AND DISPLAY ---
const nameInput = document.getElementById("nameInput") as HTMLInputElement;
const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;
const displayName = document.getElementById("displayName") as HTMLParagraphElement;

submitBtn.addEventListener("click", () => {
    displayName.innerHTML = nameInput.value;
});

// --- TOGGLE VISIBILITY ---
const toggleBtn = document.getElementById("toggleBtn") as HTMLButtonElement;
const hiddenText = document.getElementById("hiddenText") as HTMLParagraphElement;

toggleBtn.addEventListener("click", () => {
    hiddenText.style.display = (hiddenText.style.display == "none") ? "block" : "none";
});

// --- ADD / DELETE ITEMS ---
const itemInput = document.getElementById("itemInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const itemList = document.getElementById("itemList") as HTMLUListElement;


addBtn.addEventListener("click", () => {
    let listItem = document.createElement("li");
    listItem.innerHTML = itemInput.value;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "delete";

    deleteBtn.addEventListener("click", () => {
        listItem.remove();
    });

    listItem.append(deleteBtn);
    itemList.append(listItem);
    itemInput.value = "";
});


// --- COUNTER WITH INCREMENT AND DECREMENT
const decreaseBtn = document.getElementById("decreaseBtn") as HTMLButtonElement;
const increaseBtn = document.getElementById("increaseBtn") as HTMLButtonElement;
const counter = document.getElementById("counter") as HTMLSpanElement;

decreaseBtn.addEventListener("click", () => {
    let currentCount = parseInt(counter.innerText);
    let newCount = currentCount - 1;
    counter.innerHTML = newCount.toString();
});

increaseBtn.addEventListener("click", () => {
    let currentCount = parseInt(counter.innerText);
    let newCount = currentCount + 1;
    counter.innerHTML = newCount.toString();
});

// --- CHANGE BACKGROUND COLOR ---
const colorSelect = document.getElementById("colorSelect") as HTMLSelectElement;
const colorBox = document.getElementById("colorBox") as HTMLDivElement;

colorSelect.addEventListener("change", () => {
    colorBox.style.backgroundColor = colorSelect.value;
});

// --- CHARACTER COUNT ---
const textInput = document.getElementById("textInput") as HTMLTextAreaElement;
const charCount = document.getElementById("charCount") as HTMLParagraphElement;

textInput.addEventListener("input", () => {
    charCount.innerHTML = `${textInput.value.length} characters`;
});

// --- TO-DO APP ---
const todoInput = document.getElementById("todoInput") as HTMLInputElement;
const addTodo = document.getElementById("addTodo") as HTMLButtonElement;
const todoList = document.getElementById("todoList") as HTMLUListElement;

addTodo.addEventListener("click", () => {
    let todoItem = document.createElement("li");

    let todoCheck = document.createElement("input");
    todoCheck.type = "checkbox";

    let todoText = document.createElement("span");
    todoText.innerText = todoInput.value;

    let deleteTodoBtn = document.createElement("button");
    deleteTodoBtn.innerText = "delete";

    todoCheck.addEventListener("change", (event: Event) => {
        console.log(event.target);
        todoCheck.checked ? todoText.style.textDecoration = "line-through" : todoText.style.textDecoration = "none"
    });

    deleteTodoBtn.addEventListener("click", () => {
        todoItem.remove();
    });

    todoItem.append(todoCheck);
    todoItem.append(todoText);
    todoItem.append(deleteTodoBtn);

    todoList.append(todoItem);
    todoInput.value = "";
});
