
$(document).ready(function() {

    // player name

    let name = localStorage.getItem("playerName");

    if (!name) {
        name = "Stranger";
    }

    $("#welcome").text("Welcome inside, " + name + ".");


    // player progress

    let canInteract = false;
    let shuttersOpened = false;
    let horseshoeInspected = false;
    let hayMoved = false;
    let hasKey = false;
    let lightsOn = true;
    let lanternsUsed = false;
    let stableCompleted = false;


    // hide elements until needed

    $("#key").hide();
    $("#darkness").hide();
    $("#horseshoe-closeup").hide();
    $("#leave-stable").hide();
    $("#environment-output").hide();


  
// show dialogue

function showDialogue(message) {

    $("#environment-output")
        .stop(true, true)
        .text(message)
        .fadeIn(500);

}


// hide dialogue

function hideDialogue() {

    $("#environment-output").stop(true, true).fadeOut(500);

}


// start exploring

function startExploring() {

    showDialogue(
        "Look around."
    );

    // allow the player to interact with objects

    canInteract = true;

    // hide dialogue after 5 seconds

    setTimeout(function() {

        hideDialogue();

    }, 5000);

}


// first choice: yes

$("#move-on").click(function() {

    // hide the entire introduction

    $("#introduction").hide();

    showDialogue(
        "You try to remember how you got here, but your mind is blank."
    );

    // allow time to read the dialogue

    setTimeout(function() {

        startExploring();

    }, 5000);

});


// second choice: where am i?

$("#ask-question").click(function() {

    // hide the entire introduction

    $("#introduction").hide();

    showDialogue(
        "It doesn't matter where you are. The real question is, what do you remember?"
    );

    // allow time to read the dialogue

    setTimeout(function() {

        startExploring();

    }, 5000);

});


    // hover over shutters

    $("#shutter-left, #shutter-right").hover(function() {

        if (canInteract === true) {

            $("#hover-text").text("Open the shutters");

        }

    }, function() {

        $("#hover-text").text("");

    });


    // open shutters

    $("#shutter-left, #shutter-right").click(function() {

        if (canInteract === true && shuttersOpened === false) {

            shuttersOpened = true;

            $("#shutter-left, #shutter-right").fadeOut(800);

            $("#hover-text").text("");

            showDialogue(
                "The forest outside doesn't look right. The trees... are purple?"
            );

            checkProgress();

        }

    });


    // hover over horseshoe

    $("#horseshoe").hover(function() {

        if (canInteract === true) {

            $("#hover-text").text("Inspect the horseshoe");

        }

    }, function() {

        $("#hover-text").text("");

    });


    // inspect horseshoe

    $("#horseshoe").click(function() {

        if (canInteract === true && horseshoeInspected === false) {

            canInteract = false;

            $("#horseshoe").hide();

            $("#horseshoe-closeup").fadeIn(800);

            $("#hover-text").text("");

            showDialogue(
                "The metal is cold. It's etched with all kinds of strange symbols. You should put it down."
            );

        }

    });


    // close horseshoe

    $("#horseshoe-closeup").click(function() {

        if (horseshoeInspected === false) {

            $(this).hide();

            horseshoeInspected = true;

            canInteract = true;

            checkProgress();

        }

    });


    // hover over hay

    $("#hay").hover(function() {

        if (canInteract === true) {

            $("#hover-text").text("Move hay");

        }

    }, function() {

        $("#hover-text").text("");

    });


    // move hay

    $("#hay").click(function() {

        if (canInteract === true && hayMoved === false) {

            hayMoved = true;

            $("#hay").fadeOut(800);

            $("#key").fadeIn(800);

            $("#hover-text").text("");

            showDialogue(
                "An old key."
            );

            checkProgress();

        }

    });


    // hover over key

    $("#key").hover(function() {

        if (canInteract === true) {

            $("#hover-text").text("Collect key");

        }

    }, function() {

        $("#hover-text").text("");

    });


    // collect key

    $("#key").click(function() {

        if (canInteract === true && hayMoved === true) {

            hasKey = true;

            $("#key").hide();

            $("#hover-text").text("");

            checkProgress();

        }

    });


    // hover over lanterns

    $("#lantern-left, #lantern-right").hover(function() {

        if (canInteract === true) {

            if (lightsOn === true) {

                $("#hover-text").text("Turn off the lights");

            } else {

                $("#hover-text").text("Turn on the lights");

            }

        }

    }, function() {

        $("#hover-text").text("");

    });


    // turn lanterns on and off

    $("#lantern-left, #lantern-right").click(function() {

        if (canInteract === true) {

            lightsOn = !lightsOn;

            if (lightsOn === false) {

                $("#darkness").fadeIn(500);

                $("#lantern-left, #lantern-right")
                    .addClass("lights-off");

                lanternsUsed = true;

                $("#hover-text").text("Turn on the lights");

                showDialogue(
                    "The lights go out. It's not right. Something is out there watching."
                );

            } else {

                $("#darkness").fadeOut(500);

                $("#lantern-left, #lantern-right")
                    .removeClass("lights-off");

                $("#hover-text").text("Turn off the lights");

                showDialogue(
                    "The lanterns illuminate"
                );

            }

            checkProgress();

        }

    });


    // check if all interactions are complete

    function checkProgress() {

        console.log("shutters:", shuttersOpened);
        console.log("horseshoe:", horseshoeInspected);
        console.log("hay:", hayMoved);
        console.log("key:", hasKey);
        console.log("lanterns:", lanternsUsed);

        if (
            shuttersOpened === true &&
            horseshoeInspected === true &&
            hayMoved === true &&
            hasKey === true &&
            lanternsUsed === true &&
            stableCompleted === false
        ) {

            stableCompleted = true;

            canInteract = false;

            $("#hover-text").text("");

            // wait before final dialogue

            setTimeout(function() {

                lightsOn = false;

                $("#darkness").fadeIn(1000);

                $("#lantern-left, #lantern-right")
                    .addClass("lights-off");

                showDialogue(
                    "You hear noises coming from outside the window as the cold breeze forces itself in. They are unnatural and disturbing."
                );

            }, 3000);


            // reveal escape button

            setTimeout(function() {

                showDialogue(
                    "You need to get out."
                );

                $("#leave-stable").css({
                    "display": "block",
                    "visibility": "visible",
                    "opacity": "1",
                    "pointer-events": "auto",
                    "z-index": "999"
                });

                console.log("escape button revealed");

            }, 7000);

        }

    }


    // escape the stable

    $("#leave-stable").click(function() {

        $(this).hide();

        showDialogue(
            "Shaking, you turn the iron key. *click*"
        );

        setTimeout(function() {

            $("#scene").fadeOut(2000, function() {

                window.location.href = "env08.html";

            });

        }, 3500);

    });

});
