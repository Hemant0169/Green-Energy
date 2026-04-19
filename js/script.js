// PRELOAD IMAGES

function preloader() {
    const imagesList = [
        "./images/Solar.jpg",
        "./images/Wind.jpg",
        "./images/Community.jpg"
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

// BUTTON NODE LIST
const buttons = document.querySelectorAll(".btn-group button");

// CONTENT CONTAINER
const contentContainer = document.getElementById("content");

// RESOURCE OBJECT
const resourceContent = {

    solar: {
        headingContent: "Solar Power",
        bodyText: "Solar panels let households produce their own clean electricity, lowering energy bills and reducing reliance on fossil fuels through renewable energy.",
        imgUrl: "./images/solar.jpg",
        imgAlt: "solar panels on rooftop"
    },

    wind: {
        headingContent: "Wind Power",
        bodyText: "Wind turbines convert natural wind into clean electricity, offering an efficient and sustainable energy source for homes and communities.",
        imgUrl: "./images/wind.jpg",
        imgAlt: "wind turbines in field"
    },

    community: {
        headingContent: "Community Energy",
        bodyText: "Community energy projects allow groups of households to share renewable power, making clean energy more affordable and accessible for everyone.",
        imgUrl: "./images/community.jpg",
        imgAlt: "community solar energy project"
    }
};

// HANDLE SELECTION FUNCTION

function handleSelection(event) {

    // REMOVE ACTIVE BUTTON
    for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute("id")) {
            buttons[i].removeAttribute("id");
        }
    }

    // SET ACTIVE BUTTON
    event.target.setAttribute("id", "active-button");

    let selectedData;

    // CHECK WHICH BUTTON IS CLICKED
    if (event.target.textContent === "Solar") {
        selectedData = resourceContent.solar;

    } else if (event.target.textContent === "Wind") {
        selectedData = resourceContent.wind;

    } else {
        selectedData = resourceContent.community;
    }

    // LOAD CONTENT INTO HTML
    contentContainer.innerHTML = `
        <h1>${selectedData.headingContent}</h1>
        <img src="${selectedData.imgUrl}" alt="${selectedData.imgAlt}">
        <p>${selectedData.bodyText}</p>
    `;
}

// REGISTER EVENT LISTENERS

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", handleSelection);
}