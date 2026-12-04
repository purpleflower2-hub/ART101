$("#easel").click(function() {
    window.location.href = "painting.html";
});

$("#table").click(function() {
    window.location.href = "sculpting.html";
});


 // light turns on and off

let lightsOn = true;


// hover over light

$("#light").hover(

    function() {

        if (lightsOn === true) {
            $("#hover-text").text("Turn Off the Lights");
        } else {
            $("#hover-text").text("Turn On the Lights");
        }

        $(this).css("filter", "drop-shadow(0 0 12px rgba(200, 140, 40, 0.8))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);


// click light

$("#light").click(function() {

    lightsOn = !lightsOn;

    $("#darkness").toggle();

    if (lightsOn === true) {
        $("#hover-text").text("Turn Off the Lights");
    } else {
        $("#hover-text").text("Turn On the Lights");
    }

});


 // hover over first easel

$("#easel").hover(

    function() {

        $("#hover-text").text("Paint");

        $(this).css("filter", "brightness(1) drop-shadow(0 0 8px rgba(200, 140, 40, 0.8))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);

// hover over door

$("#door").hover(

    function() {

        $("#hover-text").text("See Gallery Works");

        $(this).css("filter", "brightness(1) drop-shadow(0 0 10px rgba(53, 40, 16, 0.85))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);
