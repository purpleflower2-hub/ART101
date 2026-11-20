
let x = 0;
let y = 0;
let step = 20;

let following = false;

//when creature is clicked, run the code inside the curly brackets
$("#creature").click(function () {
  $(this).toggleClass("transformed");
//$(this) means the specific element that recieved the event/
// the creature that was clicked
//.toggleClass("transformed") means: 
// add the transformed class if it is not there remove the transformed class if it is already there

  $("#status").text("The creature changed shape.");
});
//changes the creature & the status text

$("#creature").hover(
  function () {
    $("#thought").stop(true, true).slideDown(300);
    $("#status").text("The creature revealed a thought.");
    //.slideDown(300) means: show this element with a sliding animation over 300 milliseconds
    //.stop(true, true) prevents old animations from stacking up if you move the 
  },
  function () {
    $("#thought").stop(true, true).slideUp(300);
    $("#status").text("The thought disappeared.");
  }
);
//hover() has two functions


$(document).keydown(function (event) {
//this means when a key is pressed anywhere
//on the page,, run this function

if (event.key === " " || event.code === "Space") {
//checks whther the pressed key is SPACE
event.preventDefault();
following = !following;
//this line switches the value to its opposite
$("#creature").toggleClass("following");

if (following === true) {
  $("#status").text("The creature is following your cursor.");
} else {
  $("#status").text("The creature stopped following you.");
}
}
});

$(document).mousemove(function (event) {
//when the mouse moves anywhere on the page, run this function
//keydown changes the memory
//mousemove reads the memory
if (following === true) {
//only do the next action if following mode is on
$("#creature").css({
  left: event.pageX - $("#scene").offset().left + 30,
  top: event.pageY - $("#scene").offset().top + 30
});
}
});

// This area receives keys while focused; event.key names the pressed key.
$("#stage").keydown(function (event) {
    if (event.key == "ArrowRight") {
        x = x + step;
    }
    else if (event.key == "ArrowLeft") {
        x = x - step;
    }
    else if (event.key == "ArrowDown") {
        y = y + step;
    }
    else if (event.key == "ArrowUp") {
        y = y - step;
    }
    else {
        return; // Leave other keys to the browser.
    }
    // Arrow keys move this item instead of scrolling the page.
    event.preventDefault();

    // Leave room for the whole item at the right and bottom edges.
    let maxX = $("#stage").width() - $("#item").outerWidth();
    let maxY = $("#stage").height() - $("#item").outerHeight();
    if (x < 0) { x = 0; }
    if (x > maxX) { x = maxX; }
    if (y < 0) { y = 0; }
    if (y > maxY) { y = maxY; }

    $("#item").css("left", x);
    $("#item").css("top", y);
});