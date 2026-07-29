// PRELOAD IMAGES ON PAGE LOAD
function preloader() {
    const imagesList = [
        "./images/solar.jpg",
        "./images/wind.jpg",
        "./images/community.jpg"
    ];

    const images = [];

    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }

    console.log(`Preloaded images:
    ${images[0].src}
    ${images[1].src}
    ${images[2].src}`);
}
window.addEventListener("load", preloader);

// NODE LIST OF ALL BUTTONS
const buttons = document.querySelectorAll(".btn-group button");

// REFERENCE TO THE CONTENT CONTAINER
const contentContainer = document.getElementById("content");

// RESOURCE OBJECT — stores dynamic content for each button
const resourceContent = {

    solar: {
        headingContent: "Solar Power",
        bodyText: "Solar panels let households produce their own clean electricity, lowering energy bills and reducing reliance on fossil fuels through renewable energy.",
        imgUrl: "./img/solar.jpg",
        imgAlt: "solar panels on rooftop"
    },

    wind: {
        headingContent: "Wind Power",
        bodyText: "Wind turbines convert natural wind into clean electricity, offering an efficient and sustainable energy source for homes and communities.",
        imgUrl: "./img/wind.jpg",
        imgAlt: "wind turbines in field"
    },

    community: {
        headingContent: "Community Energy",
        bodyText: "Community energy projects allow groups of households to share renewable power, making clean energy more affordable and accessible for everyone.",
        imgUrl: "./img/community.jpg",
        imgAlt: "community solar energy project"
    }
};

// HANDLE SELECTION — runs when any button is clicked
function handleSelection(event) {

    // Remove the active-button id from whichever button currently has it
    for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute("id")) {
            buttons[i].removeAttribute("id");
        }
    }

    // Assign the active-button id to the clicked button
    event.target.setAttribute("id", "active-button");

    // Determine which content to load based on the button clicked
    let selectedData;

    if (event.target.textContent === "Solar") {
        selectedData = resourceContent.solar;
    } else if (event.target.textContent === "Wind") {
        selectedData = resourceContent.wind;
    } else {
        selectedData = resourceContent.community;
    }

    // Load the selected content into the content container
    contentContainer.innerHTML = `
        <h1>${selectedData.headingContent}</h1>
        <img src="${selectedData.imgUrl}" alt="${selectedData.imgAlt}">
        <p>${selectedData.bodyText}</p>
    `;
}

// REGISTER CLICK EVENT ON EVERY BUTTON
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", handleSelection);
}