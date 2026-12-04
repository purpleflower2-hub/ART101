
let treats = 0;

// give Kaya a treat
$("#give-button").click(function() {
    treats = treats + 1;
    $("#treat-count").html("Kaya has " + treats + " treats!");
});

// take away a treat
$("#take-button").click(function() {
    treats = treats - 1;

    if (treats == 0) {
        $("#treat-count").html("Kaya has no treats!");
    } else if (treats < 0) {
        $("#treat-count").html("Kaya owes you " + -treats + " treats!");
    } else {
        $("#treat-count").html("Kaya has " + treats + " treats!");
    }
});

// reset treats
$("#reset-button").click(function() {
    treats = 0;
    $("#treat-count").html("Kaya has no treats!");
});
