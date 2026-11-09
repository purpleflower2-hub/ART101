let kaya = {
    name: "kaya",
    age: 2
};

// TODO 1: Describe Kaya's outfit
function describe(outfit) {
    if (outfit == "witch") {
        return kaya.name + " is casting evil spells on u...";
    }
    else if (outfit == "scarf") {
        return kaya.name + " is comfymaxxing<3";
    }
    else if (outfit == "harness") {
        return kaya.name + " is (pretending to be) ready for a walk!";
    }
    else if (outfit == "cone") {
        return kaya.name + " is in jail.";
    }
    else {
        return kaya.name + " is looking cute!";
    }
}

// Keep track of the current outfit
let currentOutfit = "";

// TODO 2: Change Kaya's photo and description
function showKaya(outfit) {
    $("#kaya-photo").attr("src", "kaya-" + outfit + ".ppg");
    $("#status").html(describe(outfit));

    currentOutfit = outfit;
}

// TODO 3: One click handler for all outfit buttons
$(".outfit").click(function() {
    showKaya(this.id);
});

// TODO 4: Start with the scarf outfit
showKaya("scarf");

// STRETCH: Surprise Me button
let outfits = ["witch", "scarf", "harness", "cone"];

$("#surprise-me").click(function() {

    let randomIndex = Math.floor(Math.random() * outfits.length);

    // Prevent the same outfit from appearing twice
    if (outfits[randomIndex] == currentOutfit) {
        randomIndex = (randomIndex + 1) % outfits.length;
    }

    showKaya(outfits[randomIndex]);
});