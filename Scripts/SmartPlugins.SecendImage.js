$(function () {
	if (Modernizr.touchevents) {
		var artpic = $(".art-two-picture");
		artpic.swiperight(function () {
			togglepicture(this);
		});
		artpic.swipeleft(function () {
			togglepicture(this);
		});
		artpic.swipeup(function () {
			togglepicture(this);
		});
		artpic.swipedown(function () {
			togglepicture(this);
		});
		artpic.taphold(function () {
			togglepicture(this);
		});
		function togglepicture(aimg) {
			$(aimg).children(".first-picture").toggleClass('d-none');
			$(aimg).children(".second-picture").toggleClass('d-none');

		};
	}
	else {
		$(".art-two-picture")
	.mouseover(function () {
		$(this).children(".first-picture").addClass('d-none');
		$(this).children(".second-picture").removeClass('d-none');
	})
	.mouseout(function () {
		$(this).children(".first-picture").removeClass('d-none');
		$(this).children(".second-picture").addClass('d-none');
	});
	}

});
