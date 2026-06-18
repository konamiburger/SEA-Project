/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

let coffeeShops = [
  {
    name: "Steelhead Coffee",
    rating: 4.5,
    address: "1208 E Wardlow Rd",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/VSL_CzxWUs7lT0hWHdZ9KQ/o.jpg",
  },
  {
    name: "Cyclops Coffee",
    rating: 4.5,
    address: "1732 Clark Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/GoxI8YLFxqukjnrOncaixw/o.jpg"
  },
  {
    name: "Memento Coffee Works",
    rating: 4.4,
    address: "3010 Woodruff Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/fQxrYh9zJ_yVLUD-Dr6eLA/o.jpg"
  },
  {
    name: "Coffee Parlor",
    rating: 4.2,
    address: "2944 Clark Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/J5BXfc4g1P7WdIbqgYb9Ag/o.jpg",
  },
  {
    name: "Black Dog Coffee Roasters",
    rating: 4.6,
    address: "1101 East 3rd St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/cKLqVg3EaOtx9xoE19EKTA/o.jpg",
  },
  {
    name: "The Merchant",
    rating: 4.6,
    address: "4121 Long Beach Blvd",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/Dv1t5YpvpvurWWg2W3WxYw/o.jpg",
  },
  {
    name: "Reinne’s Place",
    rating: 4.7,
    address: "1738 E 7th St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/OkD-PFDfx8Itcf9trbYogA/o.jpg",
  },
  {
    name: "CoffeeDrunk",
    rating: 4.4,
    address: "2701 E 4th St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/KN6zD-P9u-eyB-pKx2s9hA/o.jpg",
  },
  {
    name: "The Library",
    rating: 3.9,
    address: "3418 E Broadway",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/fykhlwWU084j-F9gmV9DPg/o.jpg",
  },
  {
    name: "Stereoscope Coffee",
    rating: 4.5,
    address: "4925 E 2nd St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/qrub4SWRAxwqWz-BNcKEkg/o.jpg",
  },
    {
    name: "Rad Coffee",
    rating: 4.3,
    address: "3502 Atlantic Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/DHzvrWEy-IxLfRdC5SDfpg/o.jpg",
  },
    {
    name: "Onda Coffee",
    rating: 4.9,
    address: "222 E 10th St UNIT T",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/MnWn13nuRTcFSg7y3ACepw/o.jpg",
  },
    {
    name: "Recreational Coffee",
    rating: 4.3,
    address: "237 Long Beach Blvd Ste A",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/9NkNl9dp2zF0bZlHtUOxYg/o.jpg",
  },
    {
    name: "Wood Coffee Co.",
    rating: 4.6,
    address: "2728 E 10th St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/0fQsduBltsRgHCMlDiAl4A/o.jpg",
  },
    {
    name: "Wrigley Coffee",
    rating: 4.6,
    address: "437 W Willow St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/IKHG03FvarzZmZBXAq0-nA/o.jpg",
  },
    {
    name: "Rise Juice & Coffee",
    rating: 4.8,
    address: "246 East 3rd St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/Kp5ySd-ko4IK3dBQt-ltGg/o.jpg",
  },
    {
    name: "Tierra Mia Coffee",
    rating: 3.9,
    address: "425 E Pacific Coast Hwy",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/JKKuRKXdF7krrmyFCdc1HQ/o.jpg",
  },
    {
    name: "Rose Park Coffee Roasters",
    rating: 4.3,
    address: "3044 E 4th St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/nUdQYpK1S6s9c27u6EBJSw/o.jpg",
  },
    {
    name: "Confidential Coffee",
    rating: 4.7,
    address: "137 W 6th St Ste 101",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/DLNyYqcX9XdO9ba16QjTQA/o.jpg",
  },
    {
    name: "Caffe Luxxe",
    rating: 4.0,
    address: "6420 E Pacific Coast Hwy Ste 145",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/tb1ICMyWa_O1gFBvuOD1bA/o.jpg",
  },
    {
    name: "Da Vien Coffee",
    rating: 4.4,
    address: "715 E Anaheim St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/y67BQLP4ufVzxc4CjlqP2A/o.jpg",
  },
    {
    name: "Chapter II Coffee",
    rating: 4.5,
    address: "5277 E 2nd St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/EUx-um8mcRDdHDxqqE8qxQ/o.jpg",
  },
    {
    name: "Jug Band Coffee and Tea",
    rating: 4.6,
    address: "2771 E Broadway",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/UlHt7G_jkXEqwO3X1c4WUg/o.jpg",
  },
    {
    name: "Colossus",
    rating: 4.3,
    address: "4716 2nd St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/4Mx_D64PnIXuh_BuS2QUUQ/o.jpg",
  },
    {
    name: "Dedo Coffee",
    rating: 4.4,
    address: "2156 Pacific Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/T3uOp4cYKJDHdWtRB13OsA/o.jpg",
  },
    {
    name: "Qargo Coffee",
    rating: 3.5,
    address: "707 E Ocean Blvd Unit B-106",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/na7y7VUqTPuqa86Ldq2jfQ/o.jpg",
  },
    {
    name: "Ground Hideout Coffee",
    rating: 4.0,
    address: "356 E 4th St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/GjlrvQq_IniG4yAz-cHykQ/o.jpg",
  },
    {
    name: "Local Grind Coffee + Cafe",
    rating: 3.9,
    address: "5933 E Spring St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/r-VdI7kfzMZOeyzMwQaoGg/o.jpg",
  },
    {
    name: "Philz Coffee",
    rating: 3.9,
    address: "2156 Pacific Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/GlJWV0KqyuIjx_C1Vk4i7A/o.jpg",
  },
    {
    name: "Blk Dot Coffee",
    rating: 3.7,
    address: "6473 E Pacific Coast Hwy Unit E",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/QL5zSz2RFnTG-_kBeQiL_Q/o.jpg",
  },
    {
    name: "Good Time",
    rating: 4.4,
    address: "1322 Coronado Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/VVb9ss5U7qZArkdrksbd8w/o.jpg",
  },
    {
    name: "Hot Java",
    rating: 3.9,
    address: "2101 E Broadway",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/38FzNSText6XspB6LCpkjA/o.jpg",
  },
    {
    name: "Trung Nguyen E-Coffee",
    rating: 4.3,
    address: "5710 E 7th St",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/K0szXtooQT3FJbX6GUpLQA/o.jpg",
  },
    {
    name: "Coffee Station",
    rating: 4.3,
    address: "440 Pine Ave",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/wHL27XvtGsgb6TREREsuGA/o.jpg",
  },
    {
    name: "Cafe The Scoop",
    rating: 4.7,
    address: "3960 N Studebaker Rd Ste 111",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/5ovT32en6XqeNg-oYBBCuw/o.jpg",
  },
    {
    name: "Wolf's Brew Coffee",
    rating: 4.5,
    address: "4145 Norse Way",
    imageURL: "https://s3-media0.fl.yelpcdn.com/bphoto/-uaWtSbw0y7ybEILn6iH-w/o.jpg",
  }
];

const searchInput = document.getElementById("search-input");
const reverseSearchInput = document.getElementById("reverse-search-input")
const sortDropdown = document.getElementById("sort-dropdown");
// creating a copy of coffeeShops to avoid mutating the original array during sorting
let filteredShops = [...coffeeShops];

// needed to move these out of the showCard function so the template is not wiped when search is empty
const cardContainer = document.getElementById("card-container");
const templateCard = document.querySelector(".card");


function showCards(arrayToDisplay) {
  cardContainer.innerHTML = "";

  for (let i = 0; i < arrayToDisplay.length; i++) {
    let shop = arrayToDisplay[i];

    const nextCard = templateCard.cloneNode(true);
    editCardContent(nextCard, shop); 
    cardContainer.appendChild(nextCard);
  }
}

document.addEventListener("DOMContentLoaded", () => showCards(coffeeShops));

function editCardContent(card, shop) {
  card.style.display = "block";

  const cardHeader = card.querySelector("h2");
  cardHeader.textContent = shop.name;

  const cardImage = card.querySelector("img");
  cardImage.src = shop.imageURL;
  cardImage.alt = shop.name;

  const cardRating = card.querySelector(".rating");
  cardRating.textContent = `Rating: ${shop.rating.toFixed(1)}`;

  const cardAddress = card.querySelector(".address");
  cardAddress.textContent = `Address: ${shop.address}`;
}

// searching
searchInput.addEventListener("input", (event) => {
  const searchTerm = event.target.value.toLowerCase();
  filteredShops = coffeeShops.filter(shop => {
    return shop.name.toLowerCase().includes(searchTerm);
    });
  
  showCards(filteredShops);
});


reverseSearchInput.addEventListener("input", (event) => {
  const searchTerm = event.target.value.toLowerCase();
  filteredShops = coffeeShops.filter(shop => {
    return shop.name.toLowerCase().includes(searchTerm) === false;
  });

  showCards(filteredShops);
});

// sorting
sortDropdown.addEventListener("change", (event) => {
  const sortType = event.target.value;
  
  if (sortType === "a-z") {
    filteredShops.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === "rating-high") {
    filteredShops.sort((a, b) => b.rating - a.rating);
  } else if (sortType === "rating-low") {
    filteredShops.sort((a, b) => a.rating - b.rating);
  }
  
  showCards(filteredShops);
});
