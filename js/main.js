// const titleEl = document.querySelector("#title");
// const titleEl = document.querySelector("h1");
// const titleEl = document.querySelector(".title");

// const userName = "Ann Miller";
// titleEl.textContent = `Hello, ${userName}!`;
// titleEl.style.fontFamily = "sans-serif";
// titleEl.style.color = "purple";
// titleEl.style.fontSize = "40px";
// titleEl.style.fontWeight= "900";
// titleEl.style.textAlign= "center";

// const paragraphEls = document.querySelectorAll("p");

// console.log(paragraphEls);

// const arr1 = Array.from(paragraphEls);

// console.log(arr1);

// const arrParagraphEls = [...paragraphEls];

// console.log(titleEl);

// console.log(arrParagraphEls);

// const paragraphEl = document.querySelector(".paragraph-js");
// console.log(paragraphEl);

// const wrapperEl = document.querySelector(".wrapper-js");

// console.log(wrapperEl.children);
// console.log(wrapperEl.firstElementChild);
// const firstEl = wrapperEl.firstElementChild;
// console.log(firstEl.nextElementSibling);

// const imageEl = document.querySelector('.image-js');

// imageEl.src = 'https://images.unsplash.com/\
// photo-1470071459604-3b5ec3a7fe05?q=80&w=1574&\
// auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
// imageEl.width = "400";
// if(!imageEl.hasAttribute("alt"))
// {
//     imageEl.setAttribute("alt", "nature-picture")
// }
// if (!imageEl.alt) {
//   imageEl.setAttribute("alt", "nature-picture");
// }

// console.log(imageEl);


// titleEl.remove();

// imageEl.classList.remove("image");
// imageEl.classList.toggle("new-image-class");

// const mainEl = document.querySelector("#root");

// const titleEl = document.createElement("h1")
// titleEl.textContent = "Hello, World!"

// titleEl.textContent = `Hello, ${userName}!`;
// titleEl.style.fontFamily = "sans-serif";
// titleEl.style.color = "purple";
// titleEl.style.fontSize = "40px";
// titleEl.style.fontWeight= "900";
// titleEl.style.textAlign= "center";

// mainEl.append(titleEl);  // add after first div#root
// mainEl.prepend(titleEl);  // add before </div> #root

// const markup = '<div><p>Lorem</p> </div>'

// mainEl.insertAdjacentElement('afterbegin', titleEl)
// mainEl.insertAdjacentHTML("beforeend", markup);


// console.log(titleEl)


const colors = ["#DDF8E8", "#9e0059", "#0077b6"]

const randomIndex = Math.floor(Math.random() * (2) )



document.body.style.backgroundColor = colors[randomIndex]


// CW Task 1
// const categoriesList = document.querySelector('#categories');
// const categoriesItems = categoriesList.querySelectorAll('.item');
// console.log(`Number of categories: ${categoriesItems.length}`);

// CW Task 2
// categoriesItems.forEach((item) => {
//   const title = item.querySelector('h2').textContent;
  
//   const elementsCount = item.querySelectorAll('ul li').length;

//   console.log(`Category: ${title}`);
//   console.log(`Elements: ${elementsCount}`);
// });


// CW Task 3
const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  },
];

const galleryList = document.querySelector(".gallery");


const galleryMarkup = images
  .map(
    ({ url, alt }) => `
      <li class="gallery-item">
        <img class="gallery-image" src="${url}" alt="${alt}" />
      </li>
    `
  )
  .join("");

galleryList.insertAdjacentHTML("beforeend", galleryMarkup);