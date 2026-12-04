
let count = 0;

let buttonCreature = {
    name: "Phantom",
    species: "Ghost Horse",
    favoriteFood: "Moonlight Rays",
    moods: ["sleepy", "restless", "glowing", "afraid", "angry", "confused", "haunted"]
};

// click button to awaken Phantom

$("#needy-button").click(function() {

    count = count + 1;

    // repeat moods after the last one
    let moodIndex = (count - 1) % buttonCreature.moods.length;

    let currentMood = buttonCreature.moods[moodIndex];

    // display creature information
    let message = "<p>You clicked me " + count + " times.</p>";
    message = message + "<p>You have awakened " + buttonCreature.name + ".</p>";
    message = message + "<p>He is feeling " + currentMood + ".</p>";
    message = message + "<p>A majestic creature. He is a " + buttonCreature.species + ".</p>";
    message = message + "<p>His favorite food is " + buttonCreature.favoriteFood + ".</p>";

    $("#output").html(message);

});
