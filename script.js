// JQuery Effects
// JQuery Hide / Show / Toggle
$(document).ready(function () {
  $("#hide").click(function () {
    $("p").hide();
  });
  $("#show").click(function () {
    $("p").show();
  });
  $("#toggle").click(function () {
    $("p").toggle();
  });
});
// JQuery Fade
//  JQuery FadeIn / FadeOut / FadeToggle
$(document).ready(function () {
  $("#fadeIn").click(function () {
    $("#div1").fadeIn();
    $("#div2").fadeIn("slow");
    $("#div3").fadeIn(3000);
  });
  $("#fadeOut").click(function () {
    $("#div1").fadeOut();
    $("#div2").fadeOut("slow");
    $("#div3").fadeOut(3000);
  });
  $("#fadeToggle").click(function () {
    $("#div1").fadeToggle();
    $("#div2").fadeToggle("slow");
    $("#div3").fadeToggle(3000);
  });
});

// JQuery Animate
$(document).ready(function () {
  $("#btn1").click(function () {
    $("#anim1").animate({
      left: "250px",
      opacity: "0.5",
      height: "150px",
      width: "150px",
    });
  });
  $("#btn2").click(function () {
    var anim = $("#anim2");
    anim.animate({ left: "100px" }, "slow");
    anim.animate({ fontSize: "3em" }, "slow");
  });
});

// JQuery Callback
$(document).ready(function () {
  $("#callback").click(function () {
    $("#cbtext").hide("slow", function () {
      alert("Paragraf telah disembunyikan!");
    });
  });
});

// JQuery Chaining
$(document).ready(function () {
  $("#chain").click(function () {
    $("#p1").css("color", "red").slideUp(2000).slideDown(2000);
  });
});

// JQuery HTML
// JQuery Get
$(document).ready(function () {
  $("#btn3").click(function () {
    alert("Text: " + $("#test").text());
  });
  $("#btn4").click(function () {
    alert("HTML: " + $("#test").html());
  });
  $("#btn5").click(function () {
    alert("Value: " + $("#testval").val());
  });
});

// JQuery Set
$(document).ready(function () {
  $("#btn6").click(function () {
    $("#test1").text("Hello World!");
  });
  $("#btn7").click(function () {
    $("#test2").html("<b>Hello World!</b>");
  });
  $("#btn8").click(function () {
    $("#test3").val("Donnal Duck!");
  });
  $("#btn9").click(function () {
    $("#link").attr("href", "http://unsur.ac.id");
  });
});

// JQuery Add
$(document).ready(function () {
  $("#btnjqadd1").click(function () {
    $("#jqaddp1").append("<b>Teks Tambahan</b>");
  });
  $("#btnjqadd2").click(function () {
    $("ol").append("<li>Item list yang ditambahkan</li>");
  });
});

// JQuery Remove
$(document).ready(function () {
  $("#remove").click(function () {
    $("#divrem1").remove();
  });
  $("#empty").click(function () {
    $("#divrem2").empty();
  });
});

// JQuery Show / Hide Password
$(document).ready(function () {
  $("#show-password").on("change", function () {
    var isChecked = $(this).is(":checked");
    var newType = isChecked ? "text" : "password";
    $("#password-input").attr("type", newType);
  });
});
