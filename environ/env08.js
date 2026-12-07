
$(document).ready(function() {

    // player progress

    let canInteract = false;
    let hayInspected = false;
    let openingInspected = false;
    let stallInspected = false;
    let inspectingHorse = false;
    let attackStarted = false;
    let endingStarted = false;
    let runClicks = 0;

    let dialogueTimer;


    // hide things initially

    $("#environment-output").hide();
    $("#alien-orb").hide();
    $("#zombie-horse1").hide();
    $("#zombie-horse2").hide();
    $("#alarm-overlay").hide();
    $("#darkness").hide();
    $("#escape-button").hide();


    // show dialogue

    function showDialogue(message, duration = 0) {

        // cancel the previous dialogue timer

        clearTimeout(dialogueTimer);

        $("#environment-output")
            .stop(true, true)
            .text(message)
            .fadeIn(500);

        // hide dialogue after a certain amount of time

        if (duration > 0) {

            dialogueTimer = setTimeout(function() {

                hideDialogue();

            }, duration);

        }

    }


    // hide dialogue

    function hideDialogue() {

        clearTimeout(dialogueTimer);

        $("#environment-output")
            .stop(true, true)
            .fadeOut(500);

    }


    // clear hover text

    function clearHover() {

        $("#hover-text").text("");

    }


    // check if everything has been inspected

    function allInspected() {

        return hayInspected &&
               openingInspected &&
               stallInspected;

    }


    // check player progress

    function checkProgress(message) {

        if (allInspected()) {

            showDialogue(
                message + " The strange orb begins to glow brighter.",
                7000
            );

            $("#alien-orb").addClass("orb-ready");

        } else {

            showDialogue(message, 5000);

        }

    }


    // begin exploring

    $("#move-on").click(function() {

        $("#introduction").hide();

        showDialogue(
            "The door locks behind you."
        );

        setTimeout(function() {

            showDialogue(
                "Something is not right here."
            );

        }, 3000);

        setTimeout(function() {

            hideDialogue();

            canInteract = true;

        }, 6000);

    });


    // hover over hay

    $("#hay-area").hover(function() {

        if (canInteract && !hayInspected) {

            $("#hover-text").text("inspect hay");

        }

    }, function() {

        clearHover();

    });


    // hover over dark opening

    $("#back-opening").hover(function() {

        if (canInteract && !openingInspected) {

            $("#hover-text").text("look outside");

        }

    }, function() {

        clearHover();

    });


    // hover over horse stall

    $("#stall-area").hover(function() {

        if (canInteract && !stallInspected) {

            $("#hover-text").text("inspect stall");

        }

    }, function() {

        clearHover();

    });


    // hover over alien orb

    $("#alien-orb").hover(function() {

        if (canInteract && !attackStarted) {

            $("#hover-text").text(
                "touch the strange object"
            );

        }

    }, function() {

        clearHover();

    });


    // hover over green horse

    $("#zombie-horse2").hover(function() {

        if (inspectingHorse && !attackStarted) {

            $("#hover-text").text("pushback");

        }

    }, function() {

        clearHover();

    });


    // inspect hay

    $("#hay-area").click(function() {

        if (canInteract && !hayInspected) {

            hayInspected = true;

            clearHover();

            $(this).css("cursor", "default");

            // reveal the alien orb

            $("#alien-orb").fadeIn(1500);

            checkProgress(
                "Something strange is buried inside the hay. It's slimy and pulsating."
            );

        }

    });


    // inspect dark opening

    $("#back-opening").click(function() {

        if (canInteract && !openingInspected) {

            openingInspected = true;

            clearHover();

            $(this).css("cursor", "default");

            checkProgress(
                "You look outside. The ground is rippled in strange patterns. This isn't Earth."
            );

        }

    });


    // inspect horse stall

    $("#stall-area").click(function() {

        if (canInteract && !stallInspected) {

            canInteract = false;
            inspectingHorse = true;

            clearHover();

            $(this).css("cursor", "default");

            // reveal the green horse from the right side

            $("#zombie-horse2").css({

                left: "auto",
                bottom: "auto",
                right: "-2%",
                top: "47%",
                width: "18%",
                transform: "scaleX(-1)"

            });

            $("#zombie-horse2").fadeIn(1000);

            showDialogue(
                "What the hell is that? Click to push it back."
            );

        }

    });


    // close horse inspection

    $("#zombie-horse2").click(function() {

        if (inspectingHorse && !attackStarted) {

            inspectingHorse = false;
            stallInspected = true;

            clearHover();

            $(this).stop(true, true).fadeOut(300, function() {

                canInteract = true;

                checkProgress(
                    "The creature falls back after a hard push."
                );

            });

        }

    });


    // touch the alien orb

    $("#alien-orb").click(function() {

        if (canInteract && !attackStarted) {

            clearHover();

            // check what still needs to be inspected

            if (!openingInspected) {

                showDialogue(
                    "Look through the dark opening first.",
                    5000
                );

            } else if (!stallInspected) {

                showDialogue(
                    "Look inside the horse stall first.",
                    5000
                );

            } else if (allInspected()) {

                startAttack();

            }

        }

    });


    // begin the horse attack

    function startAttack() {

        if (attackStarted) {

            return;

        }

        attackStarted = true;
        canInteract = false;
        runClicks = 0;

        clearHover();

        // disable exploration interactions

        $("#hay-area, #back-opening, #stall-area")
            .css("pointer-events", "none");

        $("#alien-orb, #zombie-horse2")
            .css("pointer-events", "none");

        showDialogue(
            "The moment you touch the orb, it emits a high-pitched shriek. Something rears up behind you."
        );


        // make the orb grow

        $("#alien-orb").animate({

            width: "12%"

        }, 1500);


        // turn off the lights

        setTimeout(function() {

            $("#alien-orb").fadeOut(1000);

            $("#darkness").fadeIn(1000);

            showDialogue(
                "Hooves scrape and you hear high-pitched neighs."
            );

        }, 3000);


        // reveal the red eyed horses near the opening

        setTimeout(function() {

            $("#alarm-overlay").fadeIn(500);

            $("#zombie-horse1").css({

                right: "auto",
                bottom: "auto",
                left: "76%",
                top: "42%",
                width: "7%"

            });

            $("#zombie-horse1").fadeIn(300);

        }, 6000);


        // reveal the green horse near the opening

        setTimeout(function() {

            $("#zombie-horse2").css({

                left: "auto",
                bottom: "auto",
                right: "8%",
                top: "44%",
                width: "9%"

            });

            $("#zombie-horse2").fadeIn(300);

            showDialogue(
                "THEY'RE COMING!!!"
            );

        }, 7000);


        // make both horses charge toward the player

        setTimeout(function() {

            $("#zombie-horse1").animate({

                left: "2%",
                top: "20%",
                width: "45%"

            }, 2200);

            $("#zombie-horse2").animate({

                right: "0%",
                top: "20%",
                width: "40%"

            }, 2200);


            // reveal the run button during the attack

            showDialogue(
                "RUN!"
            );

            $("#escape-button")
                .text("AHHHH!")
                .fadeIn(300);

        }, 7500);

    }


    // escape the stable

    $("#escape-button").click(function() {

        if (attackStarted && !endingStarted) {

            runClicks = runClicks + 1;


            // first click

            if (runClicks === 1) {

                $(this).text("RUN! 1/3");

                showDialogue(
                    "DON'T LOOK BACK!"
                );

            }


            // second click

            if (runClicks === 2) {

                $(this).text("RUN! 2/3");

                showDialogue(
                    "KEEP GOING!"
                );

            }


            // third click

            if (runClicks === 3) {

                endingStarted = true;

                $(this).hide();

                clearHover();

                // stop the horse animations

                $("#zombie-horse1, #zombie-horse2")
                    .stop(true, false)
                    .fadeOut(500);

                $("#alarm-overlay").fadeOut(500);

                showDialogue(
                    "YOU RUN"
                );


                // final dialogue

                setTimeout(function() {

                    showDialogue(
                        "But something strikes the back of your head..."
                    );

                }, 2500);


                // everything goes black

                setTimeout(function() {

                    $("#scene").fadeOut(2000, function() {

                        // return to the original stable

                        window.location.href = "env07.html";

                    });

                }, 5500);

            }

        }

    });

});
