
// player name

let name = localStorage.getItem("playerName");

if (name !== null) {
    $("#welcome").text("Welcome inside, " + name + ".");
}


// interactions start after the introduction

let canInteract = false;


// show dialogue

function showDialogue(message) {

    $("#environment-output").text(message).show();

}


// first choice: yes

$("#move-on").click(function() {

    $("#introduction").hide();

    showDialogue(
        "*You try to remember what happened or how you got here, but your mind is blank*"
    );

    setTimeout(function() {
        $("#environment-output").hide();
        canInteract = true;
    }, 5000);

});


// second choice: where am i?

$("#ask-question").click(function() {

    $("#introduction").hide();

    showDialogue(
        "It doesn't matter much. The real question is, what do you remember?"
    );

    setTimeout(function() {
        $("#environment-output").hide();
        canInteract = true;
    }, 5000);

});


// open shutters

$("#shutter-left, #shutter-right").click(function() {

    if (canInteract === true) {

        $("#shutter-left").hide();
        $("#shutter-right").hide();

        $("#hover-text").text("");

        showDialogue("The forest outside is silent.");

        setTimeout(function() {
            $("#environment-output").hide();
        }, 3000);

    }

});


// inspect horseshoe

$("#horseshoe").click(function() {

    if (canInteract === true) {

        $("#horseshoe-closeup").show();
        $("#hover-text").text("");

    }

});


// close horseshoe

$("#horseshoe-closeup").click(function() {

    $(this).hide();

});


// move hay

$("#hay").click(function() {

    if (canInteract === true) {

        $(this).hide();

        $("#key").show();

        $("#hover-text").text("");

        showDialogue("Ann old iron key");

        setTimeout(function() {
            $("#environment-output").hide();
        }, 3000);

    }

});


// collect key

$("#key").click(function() {

    if (canInteract === true) {

        $(this).hide();

        $("#hover-text").text("");

        showDialogue("You picked up the key.");

        setTimeout(function() {
            $("#environment-output").hide();
        }, 3000);

    }

});


// hover over shutters

$("#shutter-left, #shutter-right").hover(
    function() {
        if (canInteract === true) {
            $("#hover-text").text("Open the Shutters");
        }
    },
    function() {
        $("#hover-text").text("");
    }
);


// hover over horseshoe

$("#horseshoe").hover(
    function() {
        if (canInteract === true) {
            $("#hover-text").text("Inspect Horseshoe");
        }
    },
    function() {
        $("#hover-text").text("");
    }
);


// hover over hay

$("#hay").hover(
    function() {
        if (canInteract === true) {
            $("#hover-text").text("Move the Hay");
        }
    },
    function() {
        $("#hover-text").text("");
    }
);


// hover over key

$("#key").hover(
    function() {
        if (canInteract === true) {
            $("#hover-text").text("Pick Up Key");
        }
    },
    function() {
        $("#hover-text").text("");
    }
);


// objects glow when hovered over

$("#shutter-left, #shutter-right, #horseshoe, #hay, #key").hover(

    function() {

        if (canInteract === true) {
            $(this).css("filter", "brightness(1.3)");
        }

    },

    function() {

        $(this).css("filter", "brightness(1)");

    }

);


// lanterns turn lights on and off

let lightsOn = true;


// hover over lanterns

$("#lantern-left, #lantern-right").hover(

    function() {

        if (canInteract === true) {

            if (lightsOn === true) {
                $("#hover-text").text("Turn Off the Lights");
            } else {
                $("#hover-text").text("Turn On the Lights");
            }

            $(this).css("filter", "brightness(1.3)");

        }

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);


// click lanterns

$("#lantern-left, #lantern-right").click(function() {

    if (canInteract === true) {

        lightsOn = !lightsOn;

        $("#darkness").toggle();

        $("#lantern-left, #lantern-right").toggleClass("lights-off");

        if (lightsOn === true) {
            $("#hover-text").text("Turn Off the Lights");
        } else {
            $("#hover-text").text("Turn On the Lights");
        }

    }

});
